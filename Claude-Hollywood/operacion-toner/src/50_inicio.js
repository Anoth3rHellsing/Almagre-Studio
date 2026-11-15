/* =====================================================================
   OPERACIÓN TÓNER · LO MISMO, LOS TÍTULOS y A.L.M.A. (agente D)
   scenePrologoTN (TNPRO): el vestíbulo, lunes a las ocho, con jefe. La megafonía ha vuelto («una jornada idéntica»); la cola ficha: cada
     tarjeta, ¡CLAC! en el reloj y ¡BZZT! en la plastificadora de sobremesa de al lado. Dos becarios que ya han fichado miran la suya: el boli
     resbala. Tres deseos cumplidos en copia (la foto de una planta, el «17:00» pegado al reloj, el «CONFORME» ya marcado), cada uno con su
     ¡ta-chán! y con quien lo cuenta sentado en su mesa. Blas se sale de la cola, da un paso al frente, levanta su tarjeta y pregunta; los que
     siguen fichando le miran al pasar; la megafonía corta el hilo musical y le contesta con la circular tres (la cola, quieta, se aparta un
     poco); y la cámara va, despacio, de Blas a la plastificadora, que zumba sola. Negro.
   sceneTitulosTN (TNTTL): el tejado de noche; la consola rota del Gran Escáner parpadea en verde y la cámara se mete en ella:
     TRABAJO EN COLA: 1 · OPERACIÓN TÓNER (letra a letra) · COPIAR ALMAGRE · PENDIENTE DE FIRMA. La barra del escáner pasa una vez.
   sceneAlmaTN (TNALM): A.L.M.A., martes a las siete, con lluvia en los cristales y las bombillas encendidas. Ramiro, subido a un cajón ante
     el corcho; Rosa, con dos tazas; la Tetera, en su cajón; Dúplex, cerca. Se abre la puerta: Lina y Alba, con un avión plastificado. Todos
     alrededor de la mesa de Ramiro: las reglas, el trabajo en cola, la goma, la circular dos. Rosa le da el sombrero: «Todos los días».
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_TN, en 65_musica.js: se leen al dibujar, nunca en la carga) y,
   si no existe, las mismas cuentas desde las marcas. Lo de otros módulos (lo plastificado de 20_plastico.js) se llama con guarda y tiene
   aquí un dibujo de reserva sencillo.
   Ojo con el vestíbulo: el arco (z 520) dibuja basura si la cámara lo deja atrás: las cámaras van en z 420 o antes, y a quien quede a menos
   de 60 cm por delante del objetivo no se le dibuja.
   ===================================================================== */
/* ---------- ayudas de las tres escenas ---------- */
/* un instante de la tabla de la música, o el de reserva */
const proSonTN = (k, def) => (typeof SON_TN !== 'undefined' && SON_TN && SON_TN[k] != null) ? SON_TN[k] : def;
/* una cámara del vestíbulo que encuadra el punto (x, z) del suelo: ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae el
   suelo en pantalla (unidades, + hacia abajo); o.cx, o.cz (dónde está la cámara), o.alt (su altura en cm) */
const proCamTN = (x, z, ps, pie = 330, o = {}) => cEncXCB(x, z, ps, 0, pie, o.cx ?? x, o.cz ?? 420, -(o.alt ?? 80));
/* hacia dónde mira cada uno: los patos se dibujan mirando a la derecha y los demás a la izquierda */
const proMiraTN = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
/* el respingo de quien se vuelve de golpe en t0 */
const proBoteTN = (t, t0, h = 7) => Math.sin(seg(t, t0, t0 + .22) * PI) * h;
/* un velo oscuro para los insertos */
function proVeloTN(a, col = '16,18,26') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una hoja plastificada en pantalla (para los insertos de reserva): pinta(w, h) dibuja el papel, centrado; encima va la funda con su brillo */
function proHojaTN(o, w0, prop, pinta) { const a = o.a ?? 1; if (a <= .01) return; const k = insK(), w = (o.w ?? w0) * k, h = w * prop; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate((o.x ?? .5) * W, (o.y ?? .5) * H); ctx.rotate(o.rot ?? -.03);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + w * .02, -h / 2 + w * .03, w, h); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; pinta(w, h);
  { const pw = w * 1.07, ph = h + w * .07, u = ((T_TP * .35) % 1.6) - .3; ctx.fillStyle = 'rgba(214,232,255,.13)'; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = w * .006; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, w * .04); ctx.fill(); ctx.stroke(); ctx.clip();
    const g = ctx.createLinearGradient(-pw / 2 + u * pw, 0, -pw / 2 + u * pw + pw * .28, pw * .1); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); }
  ctx.restore(); T0(); }

/* =====================================================================
   LO MISMO · el vestíbulo de la Torre, lunes 18 de enero, a las ocho
   Planos: el vestíbulo con la cola · la bocina · el reloj y la plastificadora (¡CLAC!, ¡BZZT!) · la tarjeta bajo plástico y el boli que
   resbala · los dos que ya han fichado (detrás, pequeños, el reloj y la máquina siguen) · la foto de una planta, en su mesa · la misma mesa
   de lejos: encima, el «17:00» · el blanco en la suya, con la encuesta · «...Ni crece» · la cola: Blas da un paso al frente y levanta su
   tarjeta · Blas · la bocina · Blas, que escucha · «...¿Conservación?» · de Blas a la plastificadora. Negro.
   ===================================================================== */
/* quién está dónde: A (el blanco, con el boli) y B, los dos que ya han fichado, delante, a la derecha del arco; BLAS, donde se planta al salirse de la
   fila; PLA, la plastificadora de tarjetas; PIE, donde espera cada uno a que salga la suya; MESA, la mesa de la planta 30 con la foto de la planta
   (primera fila, en la columna del reloj de pared) */
const PRO_TN = { A: [150, 650], B: [265, 650], BLAS: [-228, 744], PLA: [TNV.PLASTI.x, TNV.PLASTI.z], PIE: [2, 826], PASO: 78, MESA: [300, 400] };
/* los instantes (los de la música, o las mismas cuentas): los ¡CLAC! (uno cada 1,25 s, menos durante los tres deseos, hasta que la megafonía corta), el
   ¡BZZT! de cada tarjeta ([retraso, duración]), el boli, los cortes de los tres deseos, y cuándo se sale Blas de la fila (blasJ: qué puesto lleva) */
let PRO_T_TN = null;
function proTiemposTN() { if (PRO_T_TN) return PRO_T_TN; const S = TNPRO, clacs = proSonTN('clacsPro', null) || (() => { const R = []; for (let k = 1; S.vestibulo + k * 1.25 < S.circular3 - .3; k++) { const c = Math.round((S.vestibulo + k * 1.25) * 100) / 100; if (c < S.deseos + .05 || c > S.nicrece + .1) R.push(c); } return R; })();
  const d0 = S.deseos + .1, dp = (S.nicrece - d0) / 3, D = proSonTN('deseos', [d0, d0 + dp, d0 + 2 * dp]), tSale = S.blas + .3;
  return PRO_T_TN = { clacs, bz: proSonTN('bzzPro', [.3, .7]), boli: proSonTN('boli', S.tarjeta + .8), boliFin: proSonTN('boliFin', S.tarjeta + 1.75), cortes: [D[0], D[1], D[2], proSonTN('deseosFin', S.nicrece)], tSale, blasJ: clacs.filter(c => c < tSale - .3).length + 1,
    corta: proSonTN('megaCorta', S.circular3 - .29), zumba: proSonTN('zumba', [S.mira + .3, S.END - .5]) }; }
/* quién es el j de la cola (Blas es el segundo cuando la cola se para) y qué lleva de color desde hace dos lunes */
const proQuienTN = (j, T) => j === T.blasJ ? 'blas' : hsh(j, 7) < .2 ? 'becarioA' : 'becario';
const proAdornoTN = j => j % 4 === 1 ? 'bufanda' : j % 5 === 2 ? 'flor' : null;
/* la tarjeta de fichar en la mano (7 × 11 cm): lado = a qué lado la lleva; plast = ya plastificada (su funda y su brillo) */
function proTarjetaTN(x, y, z, alto, lado = 1, plast = 0, k = 1) { if (z - CAM.z < 16) return; const p = PJ(x + 16 * lado, -(y + alto), z - 1), s = PS(z) * k;
  if (plast) { ctx.fillStyle = 'rgba(232,242,255,.92)'; ctx.beginPath(); ctx.roundRect(p[0] - 4.9 * s, p[1] - 6.9 * s, 9.8 * s, 13.8 * s, 1.5 * s); ctx.fill(); }
  ctx.fillStyle = 'rgb(40,36,44)'; ctx.fillRect(p[0] - 3.6 * s, p[1] - 5.6 * s, 7.2 * s, 11.2 * s); ctx.fillStyle = 'rgb(240,230,198)'; ctx.fillRect(p[0] - 3 * s, p[1] - 5 * s, 6 * s, 10 * s);
  ctx.fillStyle = 'rgb(120,110,130)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 2 * s, p[1] - (3.4 - i * 2.2) * s, 4 * s, .7 * s); ctx.fillStyle = 'rgb(112,58,168)'; ctx.fillRect(p[0] - 2 * s, p[1] + 2.6 * s, 4 * s, 1.4 * s);
  if (plast) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(p[0] - 4.9 * s, p[1] - .6 * s); ctx.lineTo(p[0] - .4 * s, p[1] - 6.9 * s); ctx.lineTo(p[0] + 1.4 * s, p[1] - 6.9 * s); ctx.lineTo(p[0] - 4.9 * s, p[1] + 2 * s); ctx.fill(); } }
/* la misma, ya plastificada (la de 20_plastico.js): el centro en (x, altura y, z) */
function proTarjetaPlastTN(x, y, z, k = 1) { if (typeof tarjetaPlastTN === 'function') return tarjetaPlastTN(x, y, z, k, {}); proTarjetaTN(x - 16, 0, z, y, 1, 1, 1.5 * k); }
/* la fila del reloj, por el camino de MNV.COLA hasta la puerta. pasos = cuántos la han dejado ya (con decimales: el paso que se está dando); desde = el primero
   que sigue en ella; fuera = [j, u]: el j se ha salido (u 0…1: los de detrás cierran el hueco) y lo dibuja la escena. cada(j, x, z, salto, flip, a, puesto) */
function proColaTN(pasos, desde, fuera, cada) { const P = MNV.COLA, paso = PRO_TN.PASO, salto = Math.sin((pasos - Math.floor(pasos + 1e-6)) * PI) * 5, tope = 1850;
  for (let j = desde; j < desde + 40; j++) { if (j === fuera[0]) continue; const puesto = j - (j > fuera[0] ? fuera[1] : 0) - pasos, d = (puesto + 1) * paso; if (d > tope) break; if (d < 30) continue;
    const [x, z, k] = torCaminoMN(P, d), dx = P[k - 1][0] - P[k][0]; if (z - CAM.z < 60) continue; cada(j, x, z, puesto < 14 ? salto : 0, Math.abs(dx) > 1 ? dx > 0 : P[k - 1][1] - P[k][1] < 0, clamp((tope - d) / 60), puesto); } }
/* la plastificadora de tarjetas (la de 20_plastico.js; si no está, un pedestal con una máquina gris, su ranura, su piloto y la tarjeta que pasa) */
function proPlastiTN(t, x, z, o = {}) { if (typeof plastiTarjetasTN === 'function') return plastiTarjetasTN(t, x, z, o); if (z - 14 - CAM.z < 30) return; const zf = z - 13, s = PS(zf), P = (dx, y) => PJ(x + dx, -y, zf);
  box3({ x0: x - 15, x1: x + 15, y0: -72, y1: 0, z0: z - 12, z1: z + 12 }, { front: [128, 132, 142], top: [164, 168, 176], left: [100, 104, 114], right: [100, 104, 114] });
  box3({ x0: x - 22, x1: x + 22, y0: -87, y1: -72, z0: z - 13, z1: z + 13 }, { front: [84, 90, 104], top: [120, 126, 138], left: [64, 70, 84], right: [64, 70, 84] });
  const a = P(-19, 80.8), b = P(19, 79.2); ctx.fillStyle = 'rgb(18,20,28)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  if (o.pasa > 0 && o.pasa < 1) { const c = P(lerp(-30, 30, o.pasa), 80), hecho = o.pasa > .5; ctx.fillStyle = hecho ? 'rgb(236,244,255)' : 'rgb(40,36,44)'; ctx.fillRect(c[0] - 6.2 * s, c[1] - 4.4 * s, 12.4 * s, 8.8 * s); ctx.fillStyle = 'rgb(240,230,198)'; ctx.fillRect(c[0] - 5 * s, c[1] - 3.2 * s, 10 * s, 6.4 * s);
    ctx.fillStyle = 'rgb(84,90,104)'; const m = P(-9, 86), n = P(9, 73.4); ctx.fillRect(m[0], m[1], n[0] - m[0], n[1] - m[1]); }
  const pl = P(15, 83.6); ctx.fillStyle = o.piloto === 'rojo' ? 'rgb(255,84,70)' : 'rgb(110,255,150)'; ctx.fillRect(pl[0] - 1.5 * s, pl[1] - 1.5 * s, 3 * s, 3 * s);
  const r = P(0, 76); ctx.fillStyle = 'rgb(226,230,238)'; ctx.font = `700 ${Math.max(2, 2.6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PLASTIFIQUE SU TARJETA', r[0], r[1]); }
/* la tarjeta bajo plástico y el boli que resbala (el inserto de 20_plastico.js; si no está, la tarjeta de «El mañana nunca muere» con una funda encima) */
function proTarjetaPantTN(t, o = {}) { if (typeof tarjetaPlastPantTN === 'function') return tarjetaPlastPantTN(t, o); const a = o.a ?? 1; if (a <= .01 || typeof tarjetaPantMN !== 'function') return;
  const R = tarjetaPantMN(t, { a, w: o.w ?? 460, x: o.x, y: o.y, rot: o.rot }), b = clamp(o.boli ?? 0), w = R.w * 1.12, h = R.h * 1.07, pt = u => [R.sx + Math.sin(u * 21) * R.w * .13 + (u - .5) * R.w * .05, R.sy + Math.sin(u * 34) * R.w * .018 + (u - .5) * R.w * .1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.save(); ctx.translate(R.x, R.y); ctx.rotate(R.rot); ctx.fillStyle = 'rgba(214,232,255,.15)'; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = R.w * .008; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, R.w * .06); ctx.fill(); ctx.stroke(); ctx.clip();
  { const u = ((t * .4) % 1.6) - .3, g = ctx.createLinearGradient(-w / 2 + u * w, 0, -w / 2 + u * w + w * .3, w * .12); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); } ctx.restore();
  if (b > 0 && b < 1) { ctx.lineCap = 'round'; for (let i = 12; i >= 1; i--) { const p = pt(b - i * .011), q = pt(b - (i - 1) * .011); ctx.strokeStyle = `rgba(40,58,150,${.7 * (1 - i / 12)})`; ctx.lineWidth = R.w * .007; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    const p = pt(b), L = R.w * .62; ctx.translate(p[0], p[1]); ctx.rotate(-.95 + Math.sin(b * 21) * .05); ctx.fillStyle = 'rgb(24,26,34)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L * .07, -L * .022); ctx.lineTo(L * .07, L * .022); ctx.fill(); ctx.fillStyle = 'rgb(40,70,170)'; ctx.fillRect(L * .07, -L * .024, L * .93, L * .048); ctx.fillStyle = 'rgb(236,238,246)'; ctx.fillRect(L * .16, -L * .024, L * .05, L * .048); }
  ctx.restore(); T0(); return R; }
/* la foto plastificada de una planta, en su soporte de alambre (la de 20_plastico.js o una de reserva) */
function proFotoPlantaTN(x, y, z, k = 1, o = {}) { if (typeof fotoPlantaTN === 'function') return fotoPlantaTN(x, y, z, k, o); if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, w = 15 * s, h = 20 * s, x0 = p[0] - w / 2, y0 = p[1] - 4 * s - h;
  ctx.strokeStyle = 'rgb(70,72,80)'; ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); ctx.moveTo(p[0] - 5 * s, p[1]); ctx.lineTo(p[0], p[1] - 5 * s); ctx.lineTo(p[0] + 5 * s, p[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgb(206,226,236)'; ctx.fillRect(x0 + s, y0 + s, w - 2 * s, h - 2 * s); ctx.fillStyle = 'rgb(176,96,60)'; ctx.fillRect(p[0] - 3.4 * s, y0 + h - 7 * s, 6.8 * s, 6 * s);
  ctx.fillStyle = 'rgb(58,150,80)'; for (const [dx, dy, r] of [[0, -11, 4], [-3.4, -8.6, 3], [3.4, -8.8, 3.2], [-1.6, -13.6, 2.6], [2, -13, 2.4]]) { ctx.beginPath(); ctx.arc(p[0] + dx * s, y0 + h + dy * s, r * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.moveTo(x0, y0 + h * .5); ctx.lineTo(x0 + w * .6, y0); ctx.lineTo(x0 + w * .8, y0); ctx.lineTo(x0, y0 + h * .68); ctx.fill(); }
/* el «17:00» plastificado, pegado con celo encima del reloj de pared (el de 20_plastico.js o uno de reserva); y = altura del centro */
function proRelojCincoTN(x, y, z, k = 1) { if (typeof relojCincoTN === 'function') return relojCincoTN(x, y, z, k); if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, w = 42 * s, h = 24 * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.04);
  ctx.fillStyle = 'rgba(232,242,255,.95)'; ctx.fillRect(-w / 2 - 2 * s, -h / 2 - 2 * s, w + 4 * s, h + 4 * s); ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(40,42,54)'; ctx.font = `700 ${15 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('17:00', 0, s);
  ctx.fillStyle = 'rgba(236,224,170,.85)'; for (const sx of [-1, 1]) ctx.fillRect(sx * w * .4 - 4 * s, -h / 2 - 5 * s, 8 * s, 6 * s); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * .1, -h / 2); ctx.lineTo(w * .06, -h / 2); ctx.lineTo(-w / 2, h * .3); ctx.fill(); ctx.restore(); }
/* la encuesta, ya contestada (el inserto de 20_plastico.js o uno de reserva) */
function proConformeTN(t, o = {}) { if (typeof conformePantTN === 'function') return conformePantTN(t, o);
  proHojaTN(o, 900, .56, (w, h) => { ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(58,60,72)'; ctx.font = `700 ${w * .036}px "Space Mono", monospace`; ctx.fillText('SINERGIA S.A. · ENCUESTA DE CLIMA LABORAL', -w * .44, -h * .34); ctx.fillRect(-w * .44, -h * .25, w * .88, w * .005);
    ctx.font = `${w * .086}px "Bebas Neue", sans-serif`; ctx.fillText('¿ESTÁ USTED CONFORME?', -w * .44, -h * .04); ctx.strokeStyle = 'rgb(58,60,72)'; ctx.lineWidth = w * .008; ctx.strokeRect(-w * .44, h * .16, w * .09, w * .09); ctx.font = `${w * .1}px "Bebas Neue", sans-serif`; ctx.fillText('SÍ', -w * .31, h * .25);
    ctx.fillStyle = 'rgb(30,32,44)'; ctx.font = `700 ${w * .12}px "Space Mono", monospace`; ctx.fillText('X', -w * .433, h * .245); ctx.fillStyle = 'rgb(120,122,134)'; ctx.font = `700 ${w * .024}px "Space Mono", monospace`; ctx.fillText('(respuesta ya impresa: no rellenar)', -w * .08, h * .26); }); }
/* los tres deseos del debate, cumplidos en copia: tres planos de tres segundos escasos, cada uno con su ¡ta-chán! (k = cuál; t0 = cuándo empieza).
   La misma mesa de la planta 30, de cerca (la foto de la planta) y de lejos (encima, al fondo, el reloj de pared con su «17:00»), y la del
   blanco, con la encuesta. Quien habla está en su mesa; la caja de diálogo va abajo en los tres */
function proDeseosTN(t, k, t0) { const pop = lerp(1.06, 1, sm(seg(t, t0, t0 + .16))) * lerp(1, 1.05, seg(t, t0, t0 + 3)), [MX, MZ] = PRO_TN.MESA, C = OF.CLOCK, S = TNPRO, luz = { tone: [226, 230, 240], vig: .45 }; fill('#000');
  if (k < 2) { camSet(torPushMN(k === 0 ? cEncXCB(MX - 22, MZ, 8.5, -74, 60, MX - 22, MZ - 290, -160) : cEncXCB(MX, MZ + 40, 4.4, -130, -120, MX, -180, -130), pop));
    oficinaMN(t, { hour: 9.2, libres: [[MX, MZ]], mesa: (x, z) => proFotoPlantaTN(x - 46, 56, z - 10, 1), items: put_ => { vecTP(put_, t, 'becario', { sad: true }, MX + 8, MZ + 40, { y: 32 });
      put_(MZ - 36, () => { if (typeof ssPapeles === 'function') ssPapeles(MX + 34, 56, MZ - 2, 5); proFotoPlantaTN(MX - 60, 56, MZ - 12, 1.5); }); put_(OF.ZB - 1.5, () => proRelojCincoTN(C.x, -C.y, OF.ZB - 1, 1.3)); } });
    postFx(t, luz); POS.becario = 0; }
  else { const AX = 0; camSet(torPushMN(cEncXCB(AX - 78, MZ, 6.0, -74, 60, AX, MZ - 290, -100), lerp(1, 1.03, seg(t, t0, t0 + 3))));
    oficinaMN(t, { hour: 9.2, libres: [[AX, MZ]], mesa: (x, z) => proFotoPlantaTN(x - 46, 56, z - 10, 1), items: put_ => { vecTP(put_, t, 'becarioA', {}, AX + 8, MZ + 40, { y: 32 }); put_(MZ - 36, () => { if (typeof ssPapeles === 'function') ssPapeles(AX - 30, 56, MZ - 2, 3); }); } });
    postFx(t, luz); proConformeTN(t, { a: 1, x: .35, y: .385, w: 520 * pop, rot: -.035 }); POS.becarioA = 0; } }
function scenePrologoTN(t) { T_TP = t; SOL.on = 0; const S = TNPRO, Q = PRO_TN, T = proTiemposTN(), A = S.A, [AX, AZ] = Q.A, [BX, BZ] = Q.B, [PX, PZ] = Q.PLA, [bx, bz] = Q.BLAS, K = T.cortes, paso = Q.PASO, [bz0, bzD] = T.bz;
  if (t >= K[0] && t < K[3]) { const k = t < K[1] ? 0 : t < K[2] ? 1 : 2; proDeseosTN(t, k, K[k]); return; }
  /* ----- la megafonía, la cola y los que fichan ----- */
  const mega = (a, b) => t > a - .3 && t < b - .3 ? .65 + .35 * Math.sin(t * 19) : 0, suena = Math.max(mega(S.buenos, S.buenosE), mega(S.circular3, S.circular3E));
  /* cada ¡CLAC!: el primero de la fila ficha, da un paso a la plastificadora (¡BZZT!), recoge su tarjeta y se va al ascensor; la fila avanza un puesto */
  let pasos = 0, hechos = 0, clac = 0, lift = 0, pasa = 0; const salen = [], quien = m => m < T.blasJ ? m : m + 1;
  T.clacs.forEach((c, m) => { pasos += sm(seg(t, c + .35, c + .7)); if (t >= c + .1) hechos++; const u = (t - c + .16) / .42; if (u > 0 && u < 1) clac = u;
    if (t >= c + .1 && t < c + bz0 + bzD + 3.0) { const f = c + bz0 + bzD + .05; salen.push([quien(m), rutaCB(t, [[c + .1, -150, 800], [c + bz0 + .3, ...Q.PIE], [f, ...Q.PIE], [f + .5, 24, 872], [f + 2.2, 300, 886], [f + 2.6, 350, 893]]), c, f]); lift = Math.max(lift, .38 * clamp(Math.min((t - f - 1.7) / .5, (f + 2.95 - t) / .1))); }
    if (t >= c + bz0 && t < c + bz0 + bzD) pasa = seg(t, c + bz0, c + bz0 + bzD); });
  /* Blas se sale de la fila, da un paso al frente y levanta su tarjeta; los que pasan le miran; con la circular, la fila se queda quieta y se aparta
     un poco; al final, todos miran a la plastificadora, que zumba sola */
  const sale = sm(seg(t, T.tSale, T.tSale + .45)), tSube = T.tSale + .5, sube = sm(seg(t, tSube, tSube + .3)) - sm(seg(t, S.preguntaE + .1, S.preguntaE + .6)), tMiran = T.tSale + .55, miranB = t >= tMiran && t < T.corta, quieta = t >= T.corta, tPla = T.zumba[0], miranP = t >= tPla,
    aparta = sm(seg(t, S.circular3 + 2.5, S.circular3 + 3.3)), zumba = sm(seg(t, tPla, tPla + .6)), [qx, qz, qk] = torCaminoMN(MNV.COLA, Math.max(paso, (T.blasJ - pasos + 1) * paso)), qdx = MNV.COLA[qk - 1][0] - MNV.COLA[qk][0], qfl = Math.abs(qdx) > 1 ? qdx > 0 : MNV.COLA[qk - 1][1] - MNV.COLA[qk][1] < 0, blx = lerp(qx, bx, sale), blz = lerp(qz, bz, sale);
  /* ----- las cámaras ----- */
  const gen = cEncXCB(20, 470, 1.5, -80, 120, -100, -260, -250), boc = cEnc(MNV.BOCINA.x - 10, MNV.BOCINA.z, 6.0, -MNV.BOCINA.y + 6, 0, -150, -230), reloj = proCamTN(-100, 840, 5.0, 400, { cx: -300, alt: 100 }),
    duo = proCamTN((AX + BX) / 2, AZ, 5.4, 350, { cx: 380, cz: 400, alt: 120 }), cuB = proCamTN(BX + 28, BZ, 8.4, 370, { cx: BX + 80, cz: 400, alt: 60 }), fila = proCamTN(-200, 790, 3.5, 300, { cx: -150, alt: 150 }),
    blasM = proCamTN(bx, bz, 7, 360, { cx: -190, alt: 80 }), blasW = proCamTN(bx + 14, bz, 4.6, 320, { cx: -170, alt: 110 }), blasCU = proCamTN(bx, bz, 9.5, 425, { cx: -205, alt: 64 }), plasC = proCamTN(PX - 1, PZ - 14, 6.4, 440, { cx: -150, alt: 90 });
  const tReloj = S.buenos + 2.3, tBoc = S.circular3 - .1, tOye = S.circular3 + 2.6;
  camSet(planoTP(t, [[A, torLentoMN(gen, A, S.buenos, 1.08)], [S.buenos - .05, torLentoMN(boc, S.buenos, tReloj, 1.06)], [tReloj, torLentoMN(reloj, tReloj, S.tarjeta, 1.04)], [S.tarjeta - .05, torLentoMN(duo, S.tarjeta, S.escritoE, 1.06)],
    [K[3] - .01, torLentoMN(cuB, K[3], S.nicreceE, 1.04)], [S.blas - .12, torLentoMN(fila, S.blas, S.pregunta, 1.05)], [S.pregunta - .12, torLentoMN(blasM, S.pregunta, S.preguntaE, 1.05)],
    [tBoc, torLentoMN(boc, tBoc, tOye, 1.06)], [tOye, torLentoMN(blasW, tOye, S.circular3E, 1.05)], [S.conservacion - .12, blasCU], [S.mira, t2 => camKeys(t2, [[S.mira + .25, blasM], [S.mira + 2.3, plasC]])]]));
  fill('#000');
  vestibuloSV(t, { cola: 0, bocinaOff: false, bocina: suena, set: { lift, floor: '0' }, reloj: { encendido: 1, clac, lleno: .86, hour: 8 + (t - A) / 3600, enchufe: false }, items: put_ => {
    /* la plastificadora de tarjetas, junto al reloj (por delante de sus tarjeteros, que se pintan en z − 30): al final zumba sola */
    put_(MNV.RELOJ.z - 31, () => { proPlastiTN(t, PX + Math.sin(t * 71) * .5 * zumba, PZ, { pasa, ...(zumba > .3 ? { piloto: 'rojo' } : {}) });
      if (zumba > 0 && PZ - CAM.z > 30) { ctx.strokeStyle = `rgba(250,252,255,${.5 * zumba})`; ctx.lineWidth = Math.max(1 / U, .9 * PS(PZ)); for (let i = 0; i < 3; i++) { const u = ((t * .7 + i / 3) % 1); ctx.globalAlpha = Math.sin(u * PI); ctx.beginPath(); for (let j = 0; j <= 8; j++) { const p = PJ(PX - 12 + i * 12 + Math.sin(j * 1.3 + t * 5 + i) * 2.4, -(58 + u * 26 + j * 2.4), PZ - 13); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } ctx.globalAlpha = 1; } });
    /* los que ya han fichado: plastifican su tarjeta y se van al ascensor con ella */
    for (const [j, R, c, f] of salen) { const id = proQuienTN(j, T), a = clamp((f + 2.95 - t) / .25), hecho = t >= f - .08, espera = !hecho, tipo = proAdornoTN(j), ff = { talk: false, ...(R.mueve ? andarTP(t + j * .13, .15) : {}) }, y = R.mueve ? Math.abs(Math.sin(t * 11 + j)) * 1.8 : 0; if (R.z - CAM.z < 60) continue;
      vecTP(put_, t + j, id, ff, R.x, R.z, { y, flip: hecho || R.mueve, a, shadow: a > .6, noMark: true, after: () => { if (tipo && typeof lunAdornoMN === 'function') lunAdornoMN(id, ff, R.x, y, R.z, tipo, j); if (!espera) proTarjetaTN(R.x, y, R.z, 27, 1, hecho ? 1 : 0); } }); }
    /* la cola */
    proColaTN(pasos, quien(hechos), [T.blasJ, sale], (j, x, z, salto, fl, a, puesto) => { const id = proQuienTN(j, T), cerca = puesto < 4.5, primero = puesto < .5, mira = miranB && cerca && !(primero && clac > 0), atras = quieta && cerca ? 13 * aparta : 0,
        bote = miranB && cerca ? proBoteTN(t, tMiran + puesto * .04) : miranP ? proBoteTN(t, tPla + puesto * .03, 5) : 0, flip = miranP ? true : mira ? x < blx : fl, f = { talk: false, wide: (mira && t < S.pregunta + 2) || (miranP && cerca), ...(quieta && !miranP ? { blink: false } : {}) }, tipo = proAdornoTN(j), y = salto + bote;
      vecTP(put_, t + j * .37, id, f, x, z + atras, { y, flip, a, shadow: a > .6, noMark: true, after: () => { if (z - CAM.z < 30) return; if (tipo && typeof lunAdornoMN === 'function') lunAdornoMN(id, f, x, y, z + atras, tipo, j); proTarjetaTN(x, y, z + atras, 27 + (primero && clac > 0 ? Math.sin(clac * PI) * 24 : 0), flip ? 1 : -1, 0); } }); });
    /* Blas, con su flor: en la fila; un paso al frente, la tarjeta en alto */
    if (blz - CAM.z > 60) { const enFila = sale <= 0, f = { wide: win(t, S.circular3 + 2.3, S.conservacion - .1) || miranP, sad: win(t, S.conservacion - .1, tPla), ...(sale > 0 && sale < 1 ? andarTP(t, .12) : {}) }, y = proBoteTN(t, tSube, 9) + (enFila ? Math.sin((pasos - Math.floor(pasos + 1e-6)) * PI) * 5 : 0);
      blasTN(put_, t, f, blx, blz, { y, flip: enFila ? qfl : true, noMark: enFila, after: () => proTarjetaTN(blx - 5 * sube, y, blz, lerp(27, 84, sube), enFila && !qfl ? -1 : 1, 0, lerp(1, 1.9, sube)) }); }
    /* los dos que ya han fichado y miran su tarjeta: el blanco, con el boli */
    { const garabato = win(t, S.tarjeta - 1.2, S.tachar - .2), ay = garabato ? Math.abs(Math.sin(t * 9)) * 1.2 : 0;
      vecTP(put_, t, 'becarioA', { sad: win(t, S.tachar - .2, S.escrito) }, AX, AZ, { y: ay, flip: true, after: () => { if (AZ - CAM.z < 30) return; proTarjetaPlastTN(AX + 15, ay + 30, AZ - 2);
        if (t < S.deseos) { const s = PS(AZ), p = PJ(AX + 17 + (garabato ? Math.sin(t * 23) * 2.2 : 5), -(ay + 33 + (garabato ? Math.cos(t * 17) * .8 : -8)), AZ - 3); ctx.strokeStyle = 'rgb(24,26,34)'; ctx.lineWidth = Math.max(1 / U, 2 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 5 * s, p[1] - 9 * s); ctx.stroke(); ctx.strokeStyle = 'rgb(40,70,170)'; ctx.lineWidth = Math.max(1 / U, 1.2 * s); ctx.stroke(); ctx.lineCap = 'butt'; } } });
      vecTP(put_, t, 'becario', { sad: t >= S.nicrece - .3 && t < S.blas }, BX, BZ, { after: () => { if (BZ - CAM.z > 30) proTarjetaPlastTN(BX - 15, 30, BZ - 2); } }); }
    /* los golpes, pegados a su sitio */
    put_(MNV.RELOJ.z - 60, () => { for (const c of T.clacs) { if (t >= c && t < c + .5) ono('¡CLAC!', t, c, MNV.RELOJ.x + 46, 150, MNV.RELOJ.z - 30, '#dfe4ee', .5); if (t >= c + bz0 && t < c + bz0 + .55) ono('¡BZZT!', t, c + bz0, PX + 34, 96, PZ - 14, '#cfe6ff', .5); }
      if (zumba > .3) ono('BZZZZ', t, tPla + .5, PX + 4, 100, PZ - 14, '#cfe6ff', 1.9); });
  } });
  postFx(t, { tone: [226, 230, 240], vig: .45 });
  /* ----- la tarjeta bajo plástico: el boli resbala (o.boli: llega en .1 —SON_TN.boli—, deja de resbalar en .72 —boliFin— y se va) ----- */
  { const a = pulsoTP(t, S.tarjeta + .05, S.tachar - .12, .15, .15); if (a > 0) { proVeloTN(a * .62); proTarjetaPantTN(t, { a, w: 470, boli: t < T.boli ? .1 * seg(t, S.tarjeta + .15, T.boli) : t < T.boliFin ? lerp(.1, .72, seg(t, T.boli, T.boliFin)) : lerp(.72, 1, seg(t, T.boliFin, S.tachar - .15)) }); if (typeof onomaGO === 'function' && t >= T.boli) onomaGO(t, T.boli + .1, 'ÑIIIC', .73, .3, '206,228,255'); } }
  /* la megafonía no tiene cuerpo: su caja va abajo con la bocina y arriba cuando el plano es de quien escucha */
  if ((t >= tOye && t < S.conservacion - .12) || (t >= tReloj && t < S.tarjeta)) POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, A, A + .9)); if (t > S.END - .95) fadeTo('#000', seg(t, S.END - .95, S.END - .3)); }

/* =====================================================================
   TÍTULOS · OPERACIÓN TÓNER (11 s). El tejado de la Torre, de noche: la consola rota del Gran Escáner parpadea en verde. La cámara se mete
   en la pantalla: TRABAJO EN COLA: 1 y, letra a letra, OPERACIÓN TÓNER; con el golpe (SON_TN.ttlGolpe) el título queda impreso y la barra
   del escáner barre la pantalla entera, una vez. Debajo: COPIAR ALMAGRE · PENDIENTE DE FIRMA, y un cursor que espera. En el marco, un
   papelito pegado: «una de Ramiro Lagos».
   ===================================================================== */
const TTL_TN = { TXT: 'OPERACIÓN TÓNER', V: '130,255,176', CORTE: 1.9 };
/* la consola del tejado, parpadeando, sobre la pantalla en negro de tejConsolaMN */
function ttlConsolaTN(t, on) { if (on <= 0) return; const C = TJ.CON, z = C.z + 9.4; if (z - CAM.z < 30) return; const a = PJ(C.x - 67, -151, z), b = PJ(C.x + 67, -83, z), s = PS(z), fr = Math.floor(t * 14), cx = (a[0] + b[0]) / 2, dx = hsh(fr, 5) < .2 ? (hsh(fr, 6) - .5) * 10 * s : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.fillStyle = `rgba(60,150,96,${.18 * on})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = `rgba(${TTL_TN.V},${on})`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(3, 11 * s)}px "Space Mono", monospace`; ctx.fillText('TRABAJO EN COLA: 1', cx + dx, a[1] + 22 * s);
  if (Math.floor(t * 2.4) % 2) ctx.fillRect(a[0] + 14 * s, a[1] + 38 * s, 9 * s, 13 * s); ctx.fillStyle = 'rgba(10,14,12,.5)'; for (let i = 0; i < 5; i++) ctx.fillRect(a[0], a[1] + hsh(i, fr) * (b[1] - a[1]), b[0] - a[0], (1 + hsh(i, 8) * 4) * s); ctx.restore();
  LGT(cx, (a[1] + b[1]) / 2, 150 * s, '120,255,170', .24 * on); }
function sceneTitulosTN(t) { T_TP = t; SOL.on = 0; const S = TNTTL, Q = TTL_TN, a = t - S.A, k = insK(), V = Q.V, C = TJ.CON, E = TJ.ESC;
  const TG = clamp(proSonTN('ttlGolpe', S.A + 5.2) - S.A, 4.2, 8.2), LT = proSonTN('ttlLetras', [S.A + 2.8, S.A + 4.9]), TL = LT[0] - S.A, TL1 = Math.min(LT[1] - S.A, TG - .1), SC = proSonTN('ttlScan', [S.A + 7.6, S.A + 9.4]), TF = proSonTN('ttlFin', S.A + 10) - S.A, comp = proSonTN('ttlCompases', null), late = Array.isArray(comp) ? Math.max(0, ...comp.map(c => 1 - clamp((t - c) / .3) - (t < c ? 1 : 0))) : 0;
  if (a < Q.CORTE) {   /* 1 · el tejado: de lejos a la pantalla */
    const lejos = cEnc(C.x + 70, C.z, 2.3, -117, 40, C.z - 460, -132), cerca = cEnc(C.x, C.z, 6.6, -117, 0, C.z - 280, -114), on = hsh(Math.floor(t * 13), 3) < .7 ? 1 : .45;
    camSet(camKeys(t, [[S.A, lejos], [S.A + Q.CORTE, cerca]])); fill('#000');
    drawTejado(t, { dawn: 0, prog: 0, items: put_ => { put_(E.z - 72, () => { if (typeof tejOxidoMN === 'function') tejOxidoMN(); }); put_(C.z + 20, () => { if (typeof tejConsolaMN === 'function') tejConsolaMN(); ttlConsolaTN(t, on); }); } });
    postFx(t, { tone: [214, 222, 240], vig: .85 });
    { const u = Math.min(seg(a, .5, 1.1), 1 - seg(a, 1.9, 2.3)); if (u > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.fillStyle = 'rgb(176,184,206)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${30 * k}px "Josefin Sans", sans-serif`; ctx.fillText('A L M A G R E   S T U D I O S   P R E S E N T A', W / 2, H * .13); ctx.restore(); T0(); } }
    fadeTo(`rgb(${V})`, .8 * seg(a, Q.CORTE - .14, Q.CORTE)); fadeTo('#000', 1 - seg(a, 0, .5)); return; }
  /* 2 · dentro de la pantalla */
  const fr = Math.floor(t * 15), flick = .93 + .07 * hsh(fr, 2), golpe = a >= TG && a < TG + .14, tiembla = a >= TG && a < TG + .3 ? (1 - (a - TG) / .3) * 7 * k : 0, sx = Math.sin(a * 91) * tiembla, sy = Math.cos(a * 77) * tiembla, mono = (px, w = 700) => `${w} ${px * k}px "Space Mono", monospace`;
  fill('rgb(4,9,7)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(sx, sy);
  { const g = ctx.createRadialGradient(W / 2, H * .5, H * .1, W / 2, H * .5, W * .62); g.addColorStop(0, `rgba(26,70,46,${.9 * flick})`); g.addColorStop(.7, 'rgba(10,30,20,.9)'); g.addColorStop(1, 'rgba(2,6,4,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  const tecla = (s, a0, cps) => s.slice(0, Math.max(0, Math.floor((a - a0) * cps))), X0 = W * .1; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  /* la cabecera y el trabajo en cola */
  ctx.fillStyle = `rgba(${V},${.55 * flick})`; ctx.font = mono(22); ctx.fillText('SINERGIA S.A. · GRAN ESCÁNER · CONSOLA DEL TEJADO', X0, H * .115); ctx.textAlign = 'right'; ctx.fillText('TINTA: 12 %', W - X0, H * .115); ctx.textAlign = 'left'; ctx.fillRect(X0, H * .15, W - 2 * X0, 2 * k);
  ctx.fillStyle = `rgba(${V},${.95 * flick})`; ctx.font = mono(46); ctx.fillText(tecla('> TRABAJO EN COLA: 1', Q.CORTE + .15, 26), X0, H * .25);
  /* el título, letra a letra: lo que ya está escrito y, delante, el bloque del cursor */
  { ctx.font = `300px "Bebas Neue", sans-serif`; const px = Math.min(H * .34, 300 * (W - 2 * X0) / ctx.measureText(Q.TXT).width), n = a >= TG ? Q.TXT.length : Math.min(Q.TXT.length, Math.floor(seg(a, TL, TL1) * (Q.TXT.length + 1))), s = Q.TXT.slice(0, n), yT = H * .5; ctx.font = `${px}px "Bebas Neue", sans-serif`;
    const wT = ctx.measureText(Q.TXT).width, w = ctx.measureText(s).width;
    if (golpe) { ctx.fillStyle = `rgb(${V})`; ctx.fillRect(X0 - 14 * k, yT - px * .46, wT + 28 * k, px * .86); ctx.fillStyle = 'rgb(4,12,8)'; ctx.fillText(s, X0, yT); }
    else { ctx.shadowColor = `rgba(${V},.8)`; ctx.shadowBlur = (a >= TG ? 26 : 14) * k; ctx.fillStyle = `rgba(${a >= TG ? '190,255,214' : V},${flick})`; ctx.fillText(s, X0, yT); ctx.shadowBlur = 0;
      if (a >= TL - .6 && a < TG && (a >= TL || Math.floor(a * 6) % 2 === 0)) { ctx.fillStyle = `rgba(${V},.9)`; ctx.fillRect(X0 + w + 6 * k, yT - px * .36, px * .3, px * .7); } } }
  /* lo de debajo, y el cursor que espera la firma */
  { const s = tecla('COPIAR ALMAGRE · PENDIENTE DE FIRMA', TG + .75, 30); ctx.fillStyle = `rgba(${V},${.95 * flick})`; ctx.font = mono(40); ctx.fillText(s, X0, H * .72); if (a > TG + .75 && Math.floor(a * 2.6) % 2 === 0) ctx.fillRect(X0 + ctx.measureText(s).width + 10 * k, H * .72 - 22 * k, 24 * k, 44 * k);
    ctx.fillStyle = `rgba(${V},${.5 * flick})`; ctx.font = mono(22); ctx.fillText(tecla('1 COPIA · GRIS · ORDENADA · SIN SONRISAS', TG + 2.0, 34), X0, H * .8); ctx.fillRect(X0, H * .86, W - 2 * X0, 2 * k); ctx.fillStyle = `rgba(${V},${(a >= TF ? (Math.floor((a - TF) * 9) % 2 ? .3 : 1) : .5) * flick})`; ctx.fillText('FIRMA DE DIRECCIÓN: ________________', X0, H * .9); }
  /* las líneas del tubo, la barra del escáner (una vez, con el golpe) y el pulso de cada compás */
  ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let y = 0; y < H; y += 4 * k) ctx.fillRect(0, y, W, 1.6 * k);
  { const u = (t - SC[0]) / (SC[1] - SC[0]); if (u > 0 && u < 1) { const y = lerp(-H * .1, H * 1.1, u), g = ctx.createLinearGradient(0, y - H * .11, 0, y + H * .02); g.addColorStop(0, `rgba(${V},0)`); g.addColorStop(.85, `rgba(${V},.34)`); g.addColorStop(1, 'rgba(236,255,244,.95)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, y - H * .11, W, H * .13); ctx.globalCompositeOperation = 'source-over'; } }
  if (late > 0) { ctx.fillStyle = `rgba(${V},${.05 * late})`; ctx.fillRect(0, 0, W, H); }
  { const y = ((a * .23) % 1.3 - .15) * H; ctx.fillStyle = `rgba(${V},.035)`; ctx.fillRect(0, y, W, H * .09); }
  /* el marco del monitor y el papelito */
  { const m = 30 * k; ctx.strokeStyle = 'rgb(24,26,32)'; ctx.lineWidth = m * 2; ctx.strokeRect(0, 0, W, H); ctx.strokeStyle = 'rgb(54,58,68)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.roundRect(m, m, W - 2 * m, H - 2 * m, 26 * k); ctx.stroke();
    const u = seg(a, TG + 1.5, TG + 1.7); if (u > 0) { const w = 420 * k, h = 120 * k; ctx.translate(W - m - w * .62, H - m - h * .8); ctx.rotate(-.05 + (1 - u) * .2); ctx.scale(lerp(1.25, 1, u), lerp(1.25, 1, u)); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 6 * k, -h / 2 + 8 * k, w, h); ctx.fillStyle = 'rgb(250,232,128)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-w / 2, -h / 2, w, h * .2);
      const txt = 'una de Ramiro Lagos', v = seg(a, TG + 1.75, TG + 2.4); ctx.font = `600 ${46 * k}px "Caveat", cursive`; ctx.textAlign = 'left'; const tw = ctx.measureText(txt).width; ctx.beginPath(); ctx.rect(-tw / 2 - 6 * k, -h / 2, (tw + 12 * k) * v, h); ctx.clip(); ctx.fillStyle = 'rgb(40,58,150)'; ctx.fillText(txt, -tw / 2, 4 * k); } }
  ctx.restore(); T0();
  fadeTo(`rgb(${V})`, .8 * (1 - seg(a, Q.CORTE, Q.CORTE + .3))); if (a >= TG && a < TG + .1) fadeTo('rgb(236,255,244)', .3 * (1 - (a - TG) / .1));
  if (t > S.END - .7) fadeTo('#000', seg(t, S.END - .7, S.END - .05)); }

/* =====================================================================
   A.L.M.A. · martes 19 de enero, a las siete; fuera llueve
   La nave como en «Agua pasada», con la luz de la farola por los cristales mojados y las cinco bombillas encendidas. Primero, el corcho:
   Ramiro, subido a un cajón, mira dos fotos unidas por un hilo rojo; Rosa llega con dos tazas. Después se abre la puerta (pared izquierda,
   bajo la primera ventana) y todos acaban alrededor de la mesa de Ramiro, en fila, bajo la bombilla: Lina, Alba, la mesa (el avión y el
   sombrero), Rosa, Ramiro y, en su cajón, la Tetera; Madame Dúplex, detrás, bajo el corcho.
   ===================================================================== */
const ALM_TN = { CAJ: [-150, 1150, 70], ROSA0: [-330, 800], ROSA1: [-20, 1105], FOTOS: [-40, 182, 1.5], DUP0: [190, 1010], DUP: [-200, 900], LINA: [-235, 480], ALBA: [-150, 520], ROSA2: [95, 545], RAM2: [240, 520], TET: [400, 600, 82],
  PUERTA: { z0: 385, z1: 475, h: 204 }, AV: [-52, 53, 520], SOMB: [22, 51, 522] };
let ALM_T_TN = null;
function almTiemposTN() { if (ALM_T_TN) return ALM_T_TN; const S = TNALM; return ALM_T_TN = { abre: proSonTN('puertaAlm', S.llega + .2), cierra: proSonTN('puertaCierra', S.llega + 2.0), avion: clamp(proSonTN('avion', S.novuelanE + .15), S.novuelanE, S.avion + .5), papel: proSonTN('consolaPapel', S.consola + .3), miran: S.firme + 1.75, coge: S.cuac - .55, somb: proSonTN('sombreroAlm', S.todosE + .1) - .42 }; }
/* las dos fotos del corcho (las de 20_plastico.js; si no, dos polaroids, un hilo rojo y un papelito con «?») */
function almFotosTN(x, y, z, k = 1) { if (typeof fotosCorchoTN === 'function') return fotosCorchoTN(x, y, z, k); if (z - CAM.z < 20) return; const s = PS(z) * k, c = PJ(x, -y, z), A = elencoCanvas('ramiro', { spy: true }), B = typeof copiaCanvas === 'function' ? copiaCanvas({ spy: true, shades: true }, 0) : A;
  const pol = (dx, rot, img, txt) => { ctx.save(); ctx.translate(c[0] + dx * s, c[1]); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-13 * s, -16 * s, 28 * s, 34 * s); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-14 * s, -17 * s, 28 * s, 34 * s); ctx.fillStyle = 'rgb(196,206,214)'; ctx.fillRect(-12 * s, -15 * s, 24 * s, 23 * s);
    ctx.imageSmoothingEnabled = false; const e = 20 * s / img.height; ctx.drawImage(img, -img.width * e / 2, -13.5 * s, img.width * e, img.height * e); ctx.imageSmoothingEnabled = true; ctx.fillStyle = 'rgb(50,52,64)'; ctx.font = `700 ${4.2 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 12.6 * s);
    ctx.fillStyle = 'rgb(200,50,50)'; ctx.beginPath(); ctx.arc(0, -16 * s, 1.6 * s, 0, TAU); ctx.fill(); ctx.restore(); };
  pol(-24, -.06, A, 'ORIGINAL'); pol(24, .05, B, 'COPIA'); ctx.strokeStyle = 'rgb(200,40,44)'; ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); ctx.moveTo(c[0] - 24 * s, c[1] - 16 * s); ctx.quadraticCurveTo(c[0], c[1] - 9 * s, c[0] + 24 * s, c[1] - 16 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(255,236,130)'; ctx.fillRect(c[0] - 4.5 * s, c[1] - 9 * s, 9 * s, 9 * s); ctx.fillStyle = 'rgb(60,50,40)'; ctx.font = `700 ${8 * s}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', c[0], c[1] - 4.5 * s); }
/* el avión plastificado (el de 20_plastico.js; si no, el de papel con un brillo) y su inserto */
function almAvionTN(x, y, z, k = 1, o = {}) { if (typeof avionPlastTN === 'function') return avionPlastTN(x, y, z, k, o); if (typeof avionMN === 'function') avionMN(x, y, z, k, { rot: o.rot ?? 0, posado: o.posado, col: 0 });
  if (z - CAM.z > 20) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p[0] - 9 * s, p[1] - 5 * s, 7 * s, 1.2 * s); ctx.fillRect(p[0] + 2 * s, p[1] - 2.6 * s, 4 * s, 1 * s); } }
function almAvionPantTN(t, o = {}) { if (typeof avionPlastPantTN === 'function') return avionPlastPantTN(t, o);
  proHojaTN(o, 980, .5, (w, h) => { ctx.fillStyle = 'rgb(250,250,246)'; ctx.beginPath(); ctx.moveTo(-w * .47, h * .05); ctx.lineTo(w * .47, -h * .4); ctx.lineTo(w * .2, h * .42); ctx.lineTo(0, h * .14); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(222,224,226)'; ctx.beginPath(); ctx.moveTo(-w * .47, h * .05); ctx.lineTo(w * .47, -h * .4); ctx.lineTo(0, h * .14); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.rotate(-.2); ctx.fillStyle = 'rgb(40,58,150)'; ctx.font = `700 ${w * .062}px "Caveat", cursive`; ctx.fillText('El jueves me plastifican.', -w * .2, h * .02); ctx.fillText('¿Por qué?   —Blas', -w * .02, h * .2); ctx.restore(); }); }
/* la copia vieja de la pantalla del Gran Escáner (el inserto de 20_plastico.js o una de reserva) */
function almConsolaPantTN(t, o = {}) { if (typeof consolaCopiaPantTN === 'function') return consolaCopiaPantTN(t, o);
  proHojaTN(o, 760, .7, (w, h) => { ctx.fillStyle = 'rgb(214,214,210)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(54,56,60)'; ctx.fillRect(-w * .44, -h * .4, w * .88, h * .8); ctx.fillStyle = 'rgb(206,208,204)'; ctx.font = `700 ${w * .044}px "Space Mono", monospace`; ctx.fillText('TRABAJO EN COLA: 1', -w * .39, -h * .26);
    ctx.font = `${w * .13}px "Bebas Neue", sans-serif`; ctx.fillText('OPERACIÓN TÓNER', -w * .39, -h * .04); ctx.font = `700 ${w * .044}px "Space Mono", monospace`; ctx.fillText('COPIAR ALMAGRE', -w * .39, h * .16); ctx.fillText('PENDIENTE DE FIRMA', -w * .39, h * .27);
    ctx.fillStyle = 'rgba(30,30,34,.35)'; for (let i = 0; i < 9; i++) ctx.fillRect(-w / 2, -h / 2 + hsh(i, 41) * h, w, w * (.003 + hsh(i, 42) * .008)); }); }
/* la puerta de la calle, en la pared izquierda: ab = 0 cerrada … 1 abierta (la hoja gira hacia dentro); fuera, la tarde gris y la lluvia */
function almPuertaTN(t, ab) { const D = ALM_TN.PUERTA, x = AL.X0 + .7, P = pts => poly3(pts.map(([y, z]) => [x, y, z])), q = (pts, c) => { const R = P(pts); if (R) { ctx.fillStyle = c; ctx.fill(R); } return R; }; if (D.z0 - CAM.z < 40) return;
  q([[-D.h - 8, D.z0 - 8], [-D.h - 8, D.z1 + 8], [0, D.z1 + 8], [0, D.z0 - 8]], 'rgb(52,40,34)');
  if (ab > .02) { const a = PJ(x, -D.h, D.z0), b = PJ(x, 0, D.z1), R = P([[-D.h, D.z0], [-D.h, D.z1], [0, D.z1], [0, D.z0]]); if (R) { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(96,108,134)'); g.addColorStop(.7, 'rgb(128,136,154)'); g.addColorStop(1, 'rgb(84,90,104)'); ctx.fillStyle = g; ctx.fill(R);
      ctx.save(); ctx.clip(R); ctx.strokeStyle = 'rgba(226,234,250,.55)'; ctx.lineWidth = Math.max(1 / U, 1.1 * PS(D.z0)); ctx.beginPath(); for (let i = 0; i < 26; i++) { const u = ((t * (1.9 + hsh(i, 3)) + hsh(i, 4)) % 1), z = lerp(D.z0, D.z1, hsh(i, 5)), p = PJ(x, -D.h * (1 - u), z), r = PJ(x, -D.h * (1 - u) + 26, z + 5); ctx.moveTo(p[0], p[1]); ctx.lineTo(r[0], r[1]); } ctx.stroke(); ctx.restore(); }
    /* la luz gris que entra por el suelo */
    const F = poly3([[x, -.5, D.z0], [x, -.5, D.z1], [x + 300 * ab, -.5, D.z1 + 70], [x + 330 * ab, -.5, D.z0 - 10]]); if (F) { const p0 = PJ(x, 0, D.z0), p1 = PJ(x + 320, 0, D.z0), g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, `rgba(190,206,236,${.42 * ab})`); g.addColorStop(1, 'rgba(190,206,236,0)'); ctx.fillStyle = g; ctx.fill(F); } }
  /* la hoja: de chapa verde, con su travesaño y su tirador; las bisagras, al fondo */
  { const an = clamp(ab) * 1.25, w = D.z1 - D.z0, ex = x + Math.sin(an) * w, ez = D.z1 - Math.cos(an) * w, R = poly3([[x, -D.h, D.z1], [ex, -D.h, ez], [ex, 0, ez], [x, 0, D.z1]]); if (R) { ctx.fillStyle = 'rgb(74,96,88)'; ctx.fill(R); ctx.strokeStyle = 'rgba(24,30,28,.9)'; ctx.lineWidth = Math.max(1 / U, 1.4 * PS(D.z1)); ctx.stroke(R);
      const m = poly3([[lerp(x, ex, .1), -D.h * .56, lerp(D.z1, ez, .1)], [lerp(x, ex, .9), -D.h * .56, lerp(D.z1, ez, .9)], [lerp(x, ex, .9), -D.h * .5, lerp(D.z1, ez, .9)], [lerp(x, ex, .1), -D.h * .5, lerp(D.z1, ez, .1)]]); if (m) { ctx.fillStyle = 'rgb(56,74,68)'; ctx.fill(m); }
      const h = PJ(lerp(x, ex, .84), -96, lerp(D.z1, ez, .84)), s = PS(D.z0); ctx.fillStyle = 'rgb(196,186,150)'; ctx.fillRect(h[0] - 2 * s, h[1] - 5 * s, 4 * s, 10 * s); } } }
/* una taza con su vapor: (x, y, z) la base */
function almTazaTN(t, x, y, z, col = 'rgb(236,232,222)') { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = col; ctx.fillRect(p[0] - 3.4 * s, p[1] - 7 * s, 6.8 * s, 7 * s); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.6 / U, 1.1 * s); ctx.beginPath(); ctx.arc(p[0] + 4 * s, p[1] - 3.6 * s, 2 * s, -1.3, 1.3); ctx.stroke(); ctx.fillStyle = 'rgb(96,60,38)'; ctx.fillRect(p[0] - 2.8 * s, p[1] - 6.6 * s, 5.6 * s, 1.3 * s);
  ctx.strokeStyle = 'rgba(255,250,240,.4)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); for (let i = 0; i < 2; i++) { const u = ((t * .5 + i * .5) % 1); ctx.globalAlpha = Math.sin(u * PI); ctx.beginPath(); for (let j = 0; j <= 6; j++) { const yy = p[1] - (8 + u * 9 + j * 1.6) * s, xx = p[0] + (i * 2.4 - 1.2 + Math.sin(j * 1.2 + t * 3 + i * 2) * 1.2) * s; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.globalAlpha = 1; }
function sceneAlmaTN(t) { T_TP = t; SOL.on = 1; const S = TNALM, Q = ALM_TN, T = almTiemposTN(), A = S.A, L = S.llega, [CX, CZ, CY] = Q.CAJ, [TX, TZ, TY] = Q.TET, [FX, FY, FK] = Q.FOTOS, [DX, DZ] = Q.DUP;
  /* ----- quién está dónde ----- */
  const RO = rutaCB(t, [[A + .4, ...Q.ROSA0], [S.corcho - .5, ...Q.ROSA1], [L + .5, ...Q.ROSA1], [L + 2.6, -120, 760], [L + 4.8, ...Q.ROSA2]]),
    RA = rutaCB(t, [[L + .45, CX, CZ, CY], [L + .85, -90, 1085, 0], [L + 3.2, 210, 800, 0], [L + 5.6, ...Q.RAM2, 0]]), salto = Math.sin(seg(t, L + .45, L + .85) * PI) * 16, enMesa = t >= L + 5.6,
    DU = rutaCB(t, [[S.maquina - .1, ...Q.DUP0], [S.nocambia - .5, DX, DZ]]), LI = rutaCB(t, [[L + .4, AL.X0 + 16, 428], [L + 2.1, ...Q.LINA]]), AB = rutaCB(t, [[L + .7, AL.X0 + 16, 436], [L + 2.5, ...Q.ALBA]]), hayLA = t >= L + .4,
    abre = sm(seg(t, T.abre, T.abre + .3)) - sm(seg(t, T.cierra - .55, T.cierra)), fase2 = t >= L;
  /* el avión: en alto, en el ala de Alba; lo deja en la mesa (¡clac!) */
  const posa = seg(t, T.avion - .28, T.avion), enAlto = sm(seg(t, L + 2.3, L + 2.8)), avx = lerp(AB.x + 15, Q.AV[0], sm(posa)), avy = lerp(lerp(38, 74, enAlto), Q.AV[1] + 2, sm(posa)) + Math.sin(posa * PI) * 12, avz = lerp(AB.z - 3, Q.AV[2], sm(posa));
  /* la goma: en la bandejita de la Tetera; Ramiro la coge */
  const hayGoma = t >= S.goma + .5, bandeja = sm(seg(t, S.goma + .5, S.goma + 1.1)), cogeU = seg(t, T.coge, T.coge + .4), gx = lerp(TX - 42, RA.x + 15, sm(cogeU)), gy = lerp(TY + 16 + 14 * bandeja, 20, sm(cogeU)) + Math.sin(cogeU * PI) * 26, gz = lerp(TZ - 14, RA.z - 3, sm(cogeU));
  /* el sombrero: en la mesa; Rosa lo coge, se lo tiende, y él se lo pone */
  const tRosa = S.laley + .9, cogeS = sm(seg(t, tRosa, tRosa + .45)), tiende = sm(seg(t, S.vuelves - .15, S.vuelves + .35)), pone = seg(t, T.somb, T.somb + .42), puesto = t >= T.somb + .42,
    sx0 = lerp(lerp(Q.SOMB[0], RO.x + 40, cogeS), RO.x + 62, tiende), sy0 = lerp(lerp(Q.SOMB[1], 36, cogeS), 44, tiende) + (cogeS >= 1 ? Math.sin(t * 3.1) * 1.2 : 0), sbx = lerp(sx0, RA.x - 2, sm(pone)), sby = lerp(sy0, 43, sm(pone)) + Math.sin(pone * PI) * 16, sbz = lerp(lerp(Q.SOMB[2], RO.z - 4, cogeS), RA.z - 3, sm(pone));
  /* a quién mira cada uno */
  const miranR = t >= T.miran && t < S.goma + .5, hacia = miranR ? RA.x : win(t, S.goma + .5, S.circular2 - .2) ? TX : win(t, S.nocambia - .3, S.lanzarlo - .2) || win(t, S.firme - .2, T.miran) || win(t, S.alarchivo - .2, S.laley - .2) ? DX : win(t, S.maquina - .2, S.nocambia - .3) || win(t, S.lanzarlo - .2, S.firme - .2) || win(t, S.circular2 - .2, S.sobra - .2) ? Q.LINA[0] : win(t, S.novuelan - .3, S.maquina - .2) ? Q.ALBA[0] : RA.x;
  /* ----- las cámaras ----- */
  const nave = cEnc(-60, 860, .9, -140, 70, 120, -160), corcho = cEnc(-88, 1130, 3.1, -120, -130, 760, -110), tetW = cEncXCB(330, 580, 3.4, -80, 30, 60, 220, -100), puerta = cEncXCB(-500, 470, 2.4, -100, 40, -120, -30, -120),
    albaDos = cEnc(-178, 505, 4.6, -44, 60, 200, -62), linC = cuTP('lina', ...Q.LINA, 1.0, { d: 240 }), dupM = cuTP('duplex', DX, DZ, 1.2, { d: 300 }), dupL = cuTP('duplex', DX, DZ, 1.1, { d: 300, dx: 56 }), dupC = cuTP('duplex', DX, DZ, 1.4, { d: 290 }), dupCC = cuTP('duplex', DX, DZ, 1.6, { d: 285 }),
    grupo = cEnc(85, 530, 2.3, -62, 50, 110, -92), ramC = cuTP('ramiro', ...Q.RAM2, 1.3, { d: 230, dx: 10 }), fotos = x => cEnc(x, AL.ZB, 8.6, -FY, -10, 880, -FY + 12),
    tres = cEncXCB(292, 560, 3.6, -70, 62, 20, 230, -90), dos = cEnc(172, 530, 6, -46, 60, 230, -66);
  const tFot = S.goma + .15, tTet = S.goma + 1.0;
  camSet(planoTP(t, [[A, t2 => camKeys(t2, [[A, push(nave, .95)], [S.corcho - .3, push(nave, 1.03)]])], [S.corcho - .25, torLentoMN(corcho, S.corcho, S.eslegalE, 1.05)], [S.golpe - .12, torLentoMN(tetW, S.golpe, S.golpeE, 1.05)], [S.yalose - .12, torPushMN(corcho, 1.16)],
    [L, torLentoMN(puerta, L, S.novuelan, 1.06)], [S.novuelan - .12, torLentoMN(albaDos, S.novuelan, S.avion, 1.05)], [S.maquina - .1, torLentoMN(linC, S.maquina, S.maquinaE, 1.05)], [S.nocambia - .12, torLentoMN(dupM, S.nocambia, S.nocambiaE, 1.05)], [S.perfecto - .15, torLentoMN(dupC, S.perfecto, S.perfectoE, 1.05)],
    [S.consola, dupM], [S.encola - .1, torLentoMN(dupL, S.encola, S.malDiaE, 1.05)], [S.lanzarlo - .1, linC], [S.firme - .12, torLentoMN(dupC, S.firme, T.miran, 1.06)], [T.miran, torLentoMN(grupo, T.miran, tFot, 1.04)], [tFot, t2 => camKeys(t2, [[tFot, fotos(FX - 26)], [tTet, fotos(FX + 26)]])],
    [tTet, torLentoMN(tres, tTet, S.solocopiasE, 1.06)], [S.circular2 - .12, torLentoMN(linC, S.circular2, S.circular2E, 1.05)], [S.sobra - .12, ramC], [S.alarchivo - .15, torLentoMN(dupCC, S.alarchivo, S.alarchivoE, 1.07)], [S.laley - .12, torLentoMN(dos, S.laley, S.laleyE, 1.03)],
    [S.porblas - .12, torLentoMN(ramC, S.porblas, S.porblasE, 1.06)], [S.vuelves - .15, t2 => torPushMN(dos, lerp(1.03, 1.12, sm(seg(t2, S.vuelves, S.END))))]]));
  fill('#000');
  drawAlma(t, { mode: 'madrugada', board: 1, hour: 19 + (t - A) / 3600, lamps: 1, rain: 1, sign: true, tables: true, cellOpen: 0, items: put_ => {
    /* la puerta, las fotos del corcho, lo de encima de la mesa */
    put_(Q.PUERTA.z1 + 2, () => almPuertaTN(t, abre));
    put_(AL.ZB - 2, () => almFotosTN(FX, FY, AL.ZB - 1.8, FK));
    put_(AL.T1.z - AL.T1.d / 2 - 1, () => { if (!puesto && cogeS <= 0 && typeof fedoraCB === 'function') fedoraCB(Q.SOMB[0], Q.SOMB[1], Q.SOMB[2], 0, 1); if (posa >= 1) almAvionTN(Q.AV[0], Q.AV[1], Q.AV[2], .8, { posado: true, rot: .5 }); });
    /* Ramiro: en su cajón, ante el corcho; luego, junto a la mesa (sin sombrero hasta el final) */
    { const anda = RA.mueve && t > L + .85, flip = !fase2 ? false : !enMesa ? false : proMiraTN('ramiro', RA.x, hacia === RA.x ? Q.ROSA2[0] : hacia), f = ramTP(t, { nohat: !puesto, ...(anda ? waddle(t) : {}), sad: win(t, S.eslegal - .2, L) });
      vecTP(put_, t, 'ramiro', f, RA.x, RA.z, { y: RA.y + salto, flip, after: () => { if (t >= T.coge + .4 && typeof goma === 'function') goma(RA.x + (flip ? -15 : 15), 20, RA.z - 3, 1.1); if (pone > 0 && !puesto && typeof fedoraCB === 'function') fedoraCB(sbx, sby, sbz, -.2 * (1 - pone), 1); } }); }
    /* Rosa: llega con dos tazas; deja una en el cajón, al lado de Ramiro */
    { const flip = proMiraTN('rosa', RO.x, !fase2 ? CX : hacia === RA.x || t >= S.laley - .2 ? RA.x : hacia), f = { ...(RO.mueve ? andarTP(t, .2) : {}), happy: win(t, S.corcho - .2, S.eslegal) || t >= S.todos + .5, sad: win(t, S.alarchivo, S.vuelves - .2) };
      vecTP(put_, t, 'rosa', f, RO.x, RO.z, { y: RO.mueve ? Math.abs(Math.sin(t * 9)) * 2 : 0, flip, after: () => { if (t < L + .5 && typeof tazaManoCB === 'function') tazaManoCB('rosa', f, RO.x, 0, RO.z, { flip: !flip });
        if (cogeS > 0 && pone <= 0 && typeof fedoraCB === 'function') fedoraCB(sx0, sy0, RO.z - 4, 0, 1); } });
      if (t >= S.corcho + 1.2) put_(CZ - 1, () => almTazaTN(t, CX + 30, CY, CZ - 14, 'rgb(200,70,60)')); }
    /* la Tetera, en su cajón; la bandejita con la goma de borrar copias */
    vecTP(put_, t, 'tetera', { happy: win(t, S.estrenado, S.circular2) }, TX, TZ, { y: TY, flip: proMiraTN('tetera', TX, 0), after: () => { if (!hayGoma || TZ - CAM.z < 30) return; const s = PS(TZ - 14), p = PJ(TX - 42, -(TY + 16 + 14 * bandeja), TZ - 14); ctx.fillStyle = 'rgb(150,152,160)'; ctx.fillRect(p[0] - 14 * s, p[1], 28 * s, 2 * s); ctx.fillStyle = 'rgb(206,208,214)'; ctx.fillRect(p[0] - 14 * s, p[1], 28 * s, .8 * s);
      if (t < T.coge + .4 && typeof goma === 'function') goma(gx, gy, gz, 1.3); } });
    /* Madame Dúplex (se gira sola en sus líneas de espaldas) */
    if (DU.z - CAM.z > 30) duplexTN(put_, t, DU.x, DU.z, { y: DU.mueve ? Math.abs(Math.sin(t * 8)) * 1.5 : 0, f: { happy: win(t, S.nocambia, S.perfecto - .2), sad: win(t, S.encola, S.malDia) } });
    /* Lina, con el paraguas chorreando, y Alba, con el avión */
    if (hayLA) { const lf = { ...(LI.mueve ? andarTP(t, .13) : {}), angry: win(t, S.maquina - .2, S.nocambia), wide: win(t, S.lanzarlo - .1, S.firme), sad: win(t, S.circular2 - .2, S.laley) }, lfl = LI.mueve ? true : proMiraTN('lina', LI.x, hacia), ly = LI.mueve ? Math.abs(Math.sin(t * 13)) * 2.5 : 0;
      vecTP(put_, t, 'lina', lf, LI.x, LI.z, { y: ly, flip: lfl, after: () => { if (LI.z - CAM.z < 30) return; if (typeof nocParaguasRR === 'function') nocParaguasRR(LI.x + (lfl ? 10 : -10), ly, LI.z, !lfl, lfl ? .12 : -.12);
        const s = PS(LI.z), k = 1 - seg(t, L + 2, S.nocambia); ctx.fillStyle = `rgba(190,214,246,${.8 * k})`; if (k > 0) for (let i = 0; i < 3; i++) { const u = ((t * 1.7 + i * .37) % 1), p = PJ(LI.x + (lfl ? 26 : -26) + (i - 1) * 2, -(18 - u * u * 18), LI.z - 2); ctx.fillRect(p[0] - .8 * s, p[1] - 2 * s, 1.6 * s, 3 * s); } } }); }
    if (t >= L + .7) { const af = { lazo: true, sinCorbata: true, ...(AB.mueve ? andarTP(t, .13) : {}), sad: win(t, S.novuelan - .2, S.maquina), wide: win(t, S.firme, S.goma + .5) }, afl = AB.mueve ? true : posa > 0 && posa < 1 ? true : proMiraTN('b48', AB.x, t < S.maquina - .2 ? 300 : hacia === Q.ALBA[0] ? 300 : hacia), ay = AB.mueve ? Math.abs(Math.sin(t * 13 + 1)) * 2.5 : 0;
      vecTP(put_, t, 'b48', af, AB.x, AB.z, { y: ay, flip: afl, after: () => { if (posa < 1) almAvionTN(avx, avy + ay * (1 - posa), avz, .8, { rot: lerp(-.12, .1, posa) }); } }); }
    put_(300, () => { if (t >= T.avion && t < T.avion + .5) ono('¡CLAC!', t, T.avion, Q.AV[0] + 10, 84, Q.AV[2], '#eef4ff', .5); });
  } });
  postFx(t, { tone: [255, 236, 212], vig: .5 });
  /* ----- los insertos ----- */
  { const a = pulsoTP(t, S.avion + .08, S.maquina - .14, .18, .14); if (a > 0) { proVeloTN(a * .66, '20,16,18'); almAvionPantTN(t, { a, y: .47 }); } }
  { const a = pulsoTP(t, T.papel + .15, S.encola - .1, .18, .12), b = pulsoTP(t, S.encola + .05, S.malDiaE, .2, .2); if (a > 0) { proVeloTN(a * .66, '20,16,18'); almConsolaPantTN(t, { a, y: .47 }); } else if (b > 0) almConsolaPantTN(t, { a: b, x: .8, y: .56, w: 520, rot: .04 }); }
  /* la caja de diálogo: abajo mientras dura el rótulo de la hora y en el primerísimo plano de Dúplex (encima de su cabeza se ven las dos fotos) */
  if (t < S.corchoE + .2) POS.rosa = 0; if (t >= tTet && t < S.circular2 - .12) POS.tetera = H; if (t >= S.alarchivo - .15 && t < S.laley - .12) POS.duplex = 0;
  fadeTo('#000', 1 - seg(t, A, A + .9)); if (t > S.END - .9) fadeTo('#000', seg(t, S.END - .9, S.END - .1)); }

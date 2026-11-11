/* =====================================================================
   LAS BURBUJAS SON ETERNAS · EL CIELO SOBRE ALMAGRE, LA BANDEJA DEL GRAN SIFÓN Y EL GRAN SIFÓN VISTO DE FUERA (agente B)
   Nochevieja: la noche de las burbujas es la de las campanadas; la bajada, el amanecer del 1 de enero.
   · drawCieloCB(t, o): la subida. Almagre a vista de pájaro (una textura pintada una vez, más otra más fina para el centro) puesto
     como plano horizontal a o.alt metros por debajo; como la cámara no se inclina, el pueblo se coloca delante a una distancia
     proporcional a la altura (la plaza cae siempre a ~280 u bajo el horizonte y se encoge al subir). Cielo azul luminoso, luna
     grande arriba a la derecha con su reguero en el mar, estrellas, nubes finas por debajo y fuegos artificiales lejanos.
   · drawBandejaCB(t, o) y BAN: la cubierta. Suelo cromado (y 0, x −700…700, z −700…1500), barandilla de tubo a 110, la palanca-
     mástil en (0, z 1300), la red colgando a popa (z 1500…2600), el casco de vidrio verde que se eleva a la izquierda y al fondo, la
     cabeza cromada asomando por la izquierda con el pitorro (de donde sale el gran chorro, BAN.PIT), nubes por debajo, el mar.
     Lo que la escena pone más allá de la popa (z > BAN.Z1) se dibuja ANTES que el suelo: así la cubierta tapa lo que cuelga debajo.
   · granSifonCB(t, x, y, z, o): el dirigible-sifón visto de fuera, un sprite grande pintado una vez (en vuelo, en vuelo sin gas y
     varado) y encima lo animado: brillos, foco, ventanillas, la red con burbujas, la espuma en la orilla. y es la altura (positiva).
   Convención de las escenas de esta película: alturas positivas hacia arriba; PJ recibe −y.
   ===================================================================== */
const BAN = { X0: -700, X1: 700, Z0: 150, Z1: 1500, ZN: -700, RAIL: 110,
  /* la palanca-mástil: [x, z, alto]; el brazo de 300 hacia −x con la bola de 26 */
  MASTIL: [0, 1300, 400], BRAZO: 300, BOLA: 26,
  /* la red de popa: cuelga del borde (z 1500) hacia abajo y lejos */
  RED: { x0: -950, x1: 950, z0: 1500, z1: 2600, hondo: 600 },
  /* la cabeza cromada (fuera de la cubierta, a la izquierda) y la punta de su pitorro (de ahí sale el gran chorro): [x, altura, z] */
  CABEZA: [-2150, 560, 1250], PIT: [-1300, 220, 880],
  /* el casco: planta de la pared de vidrio [x, z] (de la proa, cerca y a la izquierda, a lo lejos a la derecha) y su alto */
  CASCO: [[-3400, 1500], [-2300, 1900], [-1200, 2450], [-150, 3100], [800, 3900], [1600, 4900], [2150, 6100], [2450, 7300], [2500, 8500], [2300, 9800], [1800, 11000]], CASCO_Y: [-3400, 1700], AGUA: -1500 };
const CIELOX = {};
LOAD_MO.push(['Inflando el Gran Sifón…', () => cieloPaintCB()]);

/* ---------- colores de la noche (pintados un poco más claros: el velo los baja) ---------- */
const NOCHE_CB = { velo: '150,160,214', veloA: .55, cielo: [[0, [24, 30, 70]], [.55, [46, 60, 124]], [.9, [104, 116, 178]], [1, [134, 144, 196]]],
  mar: [[0, [86, 100, 150]], [.12, [52, 66, 112]], [1, [22, 30, 62]]], luna: [255, 250, 230] };

/* =====================================================================
   PINTORES (una vez, en la carga)
   ===================================================================== */
/* el pueblo en metros (x a lo ancho, z hacia el mar); costa, río, parque, calles, plaza */
const PUEBLO_CB = { X0: -1100, X1: 1100, Z0: -900, Z1: 560, C: { X0: -260, X1: 260, Z0: -220, Z1: 300 },
  costa: x => 430 + 24 * Math.sin(x / 170) + 11 * Math.sin(x / 53 + 1) - (Math.abs(x) > 1000 ? (Math.abs(x) - 1000) * .045 : 0),
  RIO: [[-1100, -430], [-860, -300], [-640, -150], [-500, 10], [-430, 120], [-410, 250], [-370, 340], [-330, 470]],
  PARQUE: [[-370, 70], [-250, 50], [-130, 90], [-110, 220], [-160, 320], [-300, 340], [-380, 260]], INV: [-235, 215], EST: [-300, 140],
  PLAZA: 44, ALMAGRE: [[34, -26], [140, -150], [290, -320], [470, -540], [660, -790]],
  ANILLOS: [95, 175, 265, 365, 480, 600], RADIALES: [-2.6, -1.95, -1.25, -.55, .2, .9, 1.55, 2.25, 2.9] };
/* polilínea con anchura en el lienzo del pueblo */
function trazoCB(g, pts, w, col, cap = 'round') { g.strokeStyle = col; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); }
/* las calles: anillos irregulares alrededor de la plaza y radiales (en metros) */
function callesCB() { const P = PUEBLO_CB, L = [];
  P.ANILLOS.forEach((R, k) => { const pts = []; for (let i = 0; i <= 72; i++) { const a = i / 72 * TAU, r = R * (1 + .07 * Math.sin(a * 3 + k) + .04 * Math.sin(a * 7 + k * 2)); pts.push([Math.cos(a) * r * 1.15, Math.sin(a) * r]); } L.push({ pts, w: k < 2 ? 8 : 7, lamp: k < 3 ? 26 : 40 }); });
  P.RADIALES.forEach((a0, k) => { const pts = []; for (let r = P.PLAZA; r <= 700; r += 25) { const a = a0 + .12 * Math.sin(r / 90 + k); pts.push([Math.cos(a) * r * 1.15, Math.sin(a) * r]); } L.push({ pts, w: 8, lamp: 30 }); });
  /* la carretera de la costa y el paseo marítimo */ { const pts = []; for (let x = -1100; x <= 1100; x += 25) pts.push([x, P.costa(x) - 46]); L.push({ pts, w: 9, lamp: 22, paseo: true }); }
  /* caminos al campo */ for (const [a, b] of [[[-700, -200], [-1100, -380]], [[600, -300], [1100, -520]], [[-200, -620], [-330, -900]], [[300, -650], [420, -900]]]) L.push({ pts: [a, b], w: 6, lamp: 0 });
  return L; }
function puebloPaintCB() { const P = PUEBLO_CB, r = mulberry32(2401), calles = callesCB();
  /* máscara a 1 px/m: lo que no admite casas (calles, plaza, parque, río, playa y mar) */
  const MW = P.X1 - P.X0, MH = P.Z1 - P.Z0, mc = mk(MW, MH), mg = mc.getContext('2d'); mg.setTransform(1, 0, 0, -1, -P.X0, P.Z1); mg.fillStyle = '#fff'; mg.fillRect(P.X0, P.Z0, MW, MH);
  calles.forEach(c => trazoCB(mg, c.pts, c.w + 1.6, '#000')); trazoCB(mg, P.ALMAGRE, 14.6, '#000'); trazoCB(mg, P.RIO, 34, '#000');
  mg.fillStyle = '#000'; mg.beginPath(); mg.arc(0, 0, P.PLAZA + 6, 0, TAU); mg.fill(); mg.beginPath(); P.PARQUE.forEach((p, i) => i ? mg.lineTo(p[0], p[1]) : mg.moveTo(p[0], p[1])); mg.closePath(); mg.fill();
  mg.beginPath(); mg.moveTo(P.X0, P.Z1); for (let x = P.X0; x <= P.X1; x += 10) mg.lineTo(x, P.costa(x) - 54); mg.lineTo(P.X1, P.Z1); mg.closePath(); mg.fill();
  const MD = mg.getImageData(0, 0, MW, MH).data, libre = (x, z) => { const i = Math.round(x - P.X0), j = Math.round(P.Z1 - z); if (i < 0 || j < 0 || i >= MW || j >= MH) return false; return MD[(j * MW + i) * 4] > 128; };
  /* las casas: primero en hilera a los dos lados de cada calle (fachada a la calle), luego el relleno de los patios */
  const occ = new Set(), casas = [], cell = 3.2, dens = rr => rr < 300 ? .97 : rr < 470 ? .85 : rr < 620 ? .55 : rr < 760 ? .1 : .01;
  const prueba = (x, z, w, d, ang, rr) => { const ca = Math.cos(ang), sa = Math.sin(ang), cs = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [x + u * ca - v * sa, z + u * sa + v * ca]);
    const chk = [[0, 0], [-.4, -.4], [.4, -.4], [.4, .4], [-.4, .4], [0, -.4], [0, .4], [-.4, 0], [.4, 0]].map(([u, v]) => [x + u * w * ca - v * d * sa, z + u * w * sa + v * d * ca]);
    if (!chk.every(c => libre(c[0], c[1]))) return false; const keys = chk.map(c => Math.floor(c[0] / cell) + ',' + Math.floor(c[1] / cell)); if (keys.some(k => occ.has(k))) return false; keys.forEach(k => occ.add(k));
    casas.push({ x, z, w, d, ang, cs, tono: r(), luz: r(), fiesta: r() < .1, alto: rr < 200 ? 1.6 : rr < 400 ? 1.2 : 1 }); return true; };
  for (const c of [...calles, { pts: P.ALMAGRE, w: 13 }]) for (let i = 1; i < c.pts.length; i++) { const A = c.pts[i - 1], B = c.pts[i], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 1) continue; const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, ang = Math.atan2(uz, ux);
    for (const sd of [-1, 1]) { let s = r() * 4; while (s < L) { const w = 6 + r() * 7, d = 9 + r() * 6, x = A[0] + ux * (s + w / 2) - uz * sd * (c.w / 2 + 1.2 + d / 2), z = A[1] + uz * (s + w / 2) + ux * sd * (c.w / 2 + 1.2 + d / 2), rr = Math.hypot(x / 1.15, z);
      if (r() < dens(rr)) prueba(x, z, w, d, ang + (r() - .5) * .04, rr); s += w + (r() < .12 ? 3 + r() * 6 : .3); } } }
  for (let k = 0; k < 30000 && casas.length < 6000; k++) { const x = P.X0 + r() * MW, z = P.Z0 + r() * MH, rr = Math.hypot(x / 1.15, z); if (r() > dens(rr) * .8) continue;
    prueba(x, z, 6 + r() * 9, 6 + r() * 8, Math.atan2(z, x / 1.15) + PI / 2 + (r() - .5) * .3, rr); }
  CIELOX.casas = casas.length;
  const pinta = (x0, x1, z0, z1, sc) => { const T = tex((x1 - x0) * sc, (z1 - z0) * sc, 1), g = T.g, rp = mulberry32(2402); g.setTransform(sc, 0, 0, -sc, -x0 * sc, z1 * sc); const px = 1 / sc;
    /* el campo: fondo, parcelas, setos, bosquetes y las lomas de los lados */
    g.fillStyle = 'rgb(38,50,60)'; g.fillRect(x0, z0, x1 - x0, z1 - z0);
    for (let i = 0; i < 520; i++) { const cx = P.X0 + rp() * MW, cz = P.Z0 + rp() * MH, a = rp() * PI, w = 40 + rp() * 120, h = 30 + rp() * 80; g.save(); g.translate(cx, cz); g.rotate(a); g.fillStyle = cssc(pick3(rp, [[44, 58, 62], [40, 54, 52], [50, 58, 66], [36, 46, 56], [54, 62, 64]]), .8); g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = 'rgba(20,28,36,.6)'; g.lineWidth = Math.max(px, 1.6); g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); }
    for (let i = 0; i < 900; i++) { const cx = P.X0 + rp() * MW, cz = P.Z0 + rp() * MH * .8; if (Math.hypot(cx / 1.15, cz) < 640) continue; const n = 4 + (rp() * 12 | 0); for (let k = 0; k < n; k++) { const tx = cx + (rp() - .5) * 40, tz = cz + (rp() - .5) * 30, rr = 3 + rp() * 4; g.fillStyle = 'rgba(18,28,30,.9)'; g.beginPath(); g.arc(tx, tz, rr, 0, TAU); g.fill(); g.fillStyle = 'rgba(80,100,110,.35)'; g.beginPath(); g.arc(tx - rr * .3, tz + rr * .3, rr * .5, 0, TAU); g.fill(); } }
    for (const s of [-1, 1]) { const gr = g.createLinearGradient(s * 1100, 0, s * 780, 0); gr.addColorStop(0, 'rgba(22,30,40,.95)'); gr.addColorStop(1, 'rgba(22,30,40,0)'); g.fillStyle = gr; g.fillRect(Math.min(s * 1100, s * 780), z0, 320, z1 - z0); }
    /* el río: orillas, agua y brillos de la luna */
    trazoCB(g, P.RIO, 30, 'rgb(30,40,46)'); trazoCB(g, P.RIO, 22, 'rgb(34,46,82)'); trazoCB(g, P.RIO, 8, 'rgba(70,88,136,.6)');
    for (let i = 0; i < 160; i++) { const k = rp() * (P.RIO.length - 1), j = Math.floor(k), f = k - j, a = P.RIO[j], b = P.RIO[j + 1], x = lerp(a[0], b[0], f) + (rp() - .5) * 12, z = lerp(a[1], b[1], f) + (rp() - .5) * 12; g.fillStyle = `rgba(210,220,250,${.15 + rp() * .35})`; g.fillRect(x, z, 2 + rp() * 4, Math.max(px, .7)); }
    /* el parque oscuro: árboles, caminos, el estanque de Ramiro y el Invernadero */
    g.fillStyle = 'rgb(26,44,40)'; g.beginPath(); P.PARQUE.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
    g.save(); g.clip(); for (let i = 0; i < 700; i++) { const tx = -380 + rp() * 280, tz = 50 + rp() * 300, rr = 2.5 + rp() * 4.5; g.fillStyle = 'rgba(14,26,24,.95)'; g.beginPath(); g.arc(tx, tz, rr, 0, TAU); g.fill(); g.fillStyle = 'rgba(70,104,96,.4)'; g.beginPath(); g.arc(tx - rr * .3, tz + rr * .35, rr * .45, 0, TAU); g.fill(); }
      trazoCB(g, [[-370, 200], [-300, 180], [-235, 200], [-160, 170], [-115, 160]], 3, 'rgba(120,120,130,.55)'); trazoCB(g, [[-250, 55], [-245, 140], [-235, 215], [-230, 330]], 3, 'rgba(120,120,130,.55)'); g.restore();
    g.fillStyle = 'rgb(24,34,66)'; g.beginPath(); g.ellipse(P.EST[0], P.EST[1], 26, 16, .2, 0, TAU); g.fill(); g.strokeStyle = 'rgba(150,150,160,.6)'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = 'rgba(220,230,255,.35)'; g.beginPath(); g.ellipse(P.EST[0] + 6, P.EST[1] + 3, 8, 2, .2, 0, TAU); g.fill();
    { const [ix, iz] = P.INV; g.fillStyle = 'rgba(150,200,190,.55)'; g.fillRect(ix - 17, iz - 9, 34, 18); g.fillStyle = 'rgba(210,240,230,.5)'; g.fillRect(ix - 17, iz - 1, 34, 2); g.strokeStyle = 'rgba(40,60,60,.8)'; g.lineWidth = .8; for (let x = -17; x <= 17; x += 4) { g.beginPath(); g.moveTo(ix + x, iz - 9); g.lineTo(ix + x, iz + 9); g.stroke(); } g.strokeRect(ix - 17, iz - 9, 34, 18);
      const gl = g.createRadialGradient(ix, iz, 0, ix, iz, 34); gl.addColorStop(0, 'rgba(170,230,210,.25)'); gl.addColorStop(1, 'rgba(170,230,210,0)'); g.fillStyle = gl; g.fillRect(ix - 34, iz - 34, 68, 68); }
    /* las calles con su luz */
    calles.forEach(c => trazoCB(g, c.pts, c.w, 'rgb(58,58,76)')); trazoCB(g, P.ALMAGRE, 13, 'rgb(70,66,80)');
    /* la playa: arena con la luna, la orilla mojada, la espuma; el mar (fuera de la textura) queda transparente con una franja */
    { const band = (o0, o1) => { g.beginPath(); for (let x = x0; x <= x1; x += 8) g.lineTo(x, P.costa(x) + o0); for (let x = x1; x >= x0; x -= 8) g.lineTo(x, P.costa(x) + o1); g.closePath(); };
      band(-40, 0); g.fillStyle = 'rgb(124,126,146)'; g.fill(); band(-10, 0); g.fillStyle = 'rgba(70,78,108,.7)'; g.fill(); band(0, 200); g.fillStyle = 'rgb(46,62,104)'; g.fill();
      for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = x0; x <= x1; x += 6) g.lineTo(x, P.costa(x) + 2 + k * 7 + Math.sin(x / 13 + k) * 1.5); g.strokeStyle = `rgba(230,236,250,${.6 - k * .17})`; g.lineWidth = Math.max(px, 1.6 - k * .4); g.stroke(); }
      g.save(); g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 12; k++) { band(4 + k * 6, 200); g.fillStyle = 'rgba(0,0,0,.2)'; g.fill(); } band(80, 200); g.fillStyle = '#000'; g.fill(); g.restore(); }
    /* las casas: fachada al frente (−z) con ventanas encendidas, luego el tejado a dos aguas con la luna en una vertiente */
    for (const c of casas) { const hf = 3.2 * c.alto; if (c.x + 30 < x0 || c.x - 30 > x1 || c.z + 30 < z0 || c.z - 30 > z1) continue;
      g.fillStyle = 'rgb(30,28,42)'; g.beginPath(); c.cs.forEach((p, i) => i ? g.lineTo(p[0], p[1] - hf) : g.moveTo(p[0], p[1] - hf)); g.closePath(); g.fill();
      const ca = Math.cos(c.ang), sa = Math.sin(c.ang), col = mixc([84, 52, 60], [104, 74, 70], c.tono), h0 = [c.x - c.w / 2 * ca, c.z - c.w / 2 * sa], h1 = [c.x + c.w / 2 * ca, c.z + c.w / 2 * sa];
      g.fillStyle = cssc(col); g.beginPath(); c.cs.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
      /* la vertiente que mira a la luna (hacia +z y la derecha) más clara */ { const lado = (-sa * 0 + ca * 1) > 0 ? 1 : -1, q = c.cs; g.fillStyle = cssc(shc(col, .2), .9); g.beginPath(); if (lado > 0) { g.moveTo(h0[0], h0[1]); g.lineTo(h1[0], h1[1]); g.lineTo(q[2][0], q[2][1]); g.lineTo(q[3][0], q[3][1]); } else { g.moveTo(h0[0], h0[1]); g.lineTo(h1[0], h1[1]); g.lineTo(q[1][0], q[1][1]); g.lineTo(q[0][0], q[0][1]); } g.closePath(); g.fill(); }
      g.strokeStyle = cssc(shc(col, .35)); g.lineWidth = Math.max(px, .7); g.beginPath(); g.moveTo(h0[0], h0[1]); g.lineTo(h1[0], h1[1]); g.stroke();
      /* las ventanas en la fachada que se ve (el borde de más abajo) */
      let lo = 0; for (let i = 1; i < 4; i++) if ((c.cs[i][1] + c.cs[(i + 1) % 4][1]) < (c.cs[lo][1] + c.cs[(lo + 1) % 4][1])) lo = i; const A = c.cs[lo], B = c.cs[(lo + 1) % 4], nw = Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / 4));
      for (let k = 0; k < nw; k++) { const f = (k + .5) / nw, wx = lerp(A[0], B[0], f), wz = lerp(A[1], B[1], f) - hf * .5; if (hsh(c.x * 7 + k, c.z) > .42 + c.luz * .3) { g.fillStyle = hsh(k, c.z) < .8 ? 'rgb(255,206,128)' : 'rgb(200,220,255)'; g.fillRect(wx - .8, wz - .9, 1.6, 1.8); } else { g.fillStyle = 'rgba(14,14,24,.9)'; g.fillRect(wx - .7, wz - .8, 1.4, 1.6); } }
      if (c.fiesta) for (let k = 0; k <= nw * 2; k++) { const f = k / (nw * 2), wx = lerp(A[0], B[0], f), wz = lerp(A[1], B[1], f) - .4 - Math.sin(f * PI * nw) * .5; g.fillStyle = pick3(rp, ['rgb(255,90,90)', 'rgb(120,255,140)', 'rgb(255,230,90)', 'rgb(120,170,255)']); g.fillRect(wx - .45, wz - .45, .9, .9); } }
    /* las farolas: punto cálido y charco de luz */
    const farola = (x, z, k = 1) => { const gl = g.createRadialGradient(x, z, 0, x, z, 9 * k); gl.addColorStop(0, `rgba(255,214,150,${.42 * k})`); gl.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gl; g.fillRect(x - 9 * k, z - 9 * k, 18 * k, 18 * k); g.fillStyle = 'rgb(255,236,190)'; g.beginPath(); g.arc(x, z, Math.max(px * .8, .9), 0, TAU); g.fill(); };
    calles.forEach(c => { if (!c.lamp) return; let acc = 0; for (let i = 1; i < c.pts.length; i++) { const a = c.pts[i - 1], b = c.pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = (c.lamp - acc); s < L; s += c.lamp) { const f = s / L, x = lerp(a[0], b[0], f), z = lerp(a[1], b[1], f); if (Math.hypot(x / 1.15, z) > 720 && !c.paseo) continue; const nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, sd = (Math.floor(s / c.lamp) % 2 ? 1 : -1) * (c.w / 2 + 1); farola(x + nx * sd, z + nz * sd, c.paseo ? 1.1 : .8); } acc = (acc + L) % c.lamp; } });
    /* la calle Almagre: farolas a los dos lados en hilera, más juntas y más vivas */
    for (let i = 1; i < P.ALMAGRE.length; i++) { const a = P.ALMAGRE[i - 1], b = P.ALMAGRE[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; for (let s = 0; s < L; s += 16) { const f = s / L, x = lerp(a[0], b[0], f), z = lerp(a[1], b[1], f); for (const sd of [-8, 8]) farola(x + nx * sd, z + nz * sd, 1.25); } }
    /* la Plaza Mayor: la moneda de luz, el empedrado en anillos, la fuente, el árbol de Nochevieja, las guirnaldas y el Ayuntamiento */
    { const R = P.PLAZA, gl = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.8); gl.addColorStop(0, 'rgba(255,214,150,.5)'); gl.addColorStop(.55, 'rgba(255,200,130,.18)'); gl.addColorStop(1, 'rgba(255,200,130,0)'); g.fillStyle = gl; g.fillRect(-R * 1.8, -R * 1.8, R * 3.6, R * 3.6);
      const pv = g.createRadialGradient(-6, 8, 0, 0, 0, R); pv.addColorStop(0, 'rgb(236,206,150)'); pv.addColorStop(.7, 'rgb(206,170,118)'); pv.addColorStop(1, 'rgb(150,120,96)'); g.fillStyle = pv; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(120,90,70,.35)'; g.lineWidth = Math.max(px, .5); for (let rr = 8; rr < R; rr += 4) { g.beginPath(); g.arc(0, 0, rr, 0, TAU); g.stroke(); }
      g.strokeStyle = 'rgba(250,240,220,.9)'; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke();
      for (let k = 0; k < 18; k++) { const a = k / 18 * TAU; for (let s = 9; s < R; s += 2.6) { const x = Math.cos(a) * s, z = Math.sin(a) * s - Math.sin((s - 9) / (R - 9) * PI) * 1.2; g.fillStyle = ['rgb(255,90,90)', 'rgb(255,230,110)', 'rgb(120,220,255)', 'rgb(140,255,150)'][(k + Math.round(s)) % 4]; g.fillRect(x - .45, z - .45, .9, .9); } }
      g.fillStyle = 'rgb(150,140,130)'; g.beginPath(); g.arc(0, 0, 7.5, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,170,220)'; g.beginPath(); g.arc(0, 0, 6, 0, TAU); g.fill(); g.fillStyle = 'rgba(240,250,255,.9)'; g.beginPath(); g.arc(0, 0, 1.6, 0, TAU); g.fill(); g.strokeStyle = 'rgba(240,250,255,.6)'; g.lineWidth = .5; g.beginPath(); g.arc(0, 0, 3.6, 0, TAU); g.stroke();
      g.fillStyle = 'rgb(28,64,40)'; g.beginPath(); g.arc(-22, 14, 4.2, 0, TAU); g.fill(); for (let k = 0; k < 14; k++) { const a = k * 2.4, rr = 1 + (k % 4); g.fillStyle = ['rgb(255,90,90)', 'rgb(255,230,110)', 'rgb(255,255,255)'][k % 3]; g.fillRect(-22 + Math.cos(a) * rr - .35, 14 + Math.sin(a) * rr - .35, .7, .7); } g.fillStyle = 'rgb(255,240,150)'; g.fillRect(-22.6, 13.4, 1.2, 1.2);
      /* el Ayuntamiento al fondo y la torre del reloj */ g.fillStyle = 'rgb(34,30,44)'; g.fillRect(-36, R + 2 - 3, 72, 3); g.fillStyle = 'rgb(122,92,84)'; g.fillRect(-36, R + 2, 72, 22); g.fillStyle = 'rgb(150,116,100)'; g.fillRect(-36, R + 13, 72, 11); g.fillStyle = 'rgb(140,110,100)'; g.fillRect(-6, R + 6, 12, 12); g.fillStyle = 'rgb(255,240,200)'; g.beginPath(); g.arc(0, R + 6 - 1.2, 2.2, 0, TAU); g.fill();
      for (let k = -32; k <= 32; k += 4) { g.fillStyle = 'rgb(255,210,140)'; g.fillRect(k - .7, R + 1.2 - 2.4, 1.4, 1.6); } }
    return T; };
  /* los bordes de cada textura se funden con la de debajo (la comarca, el pueblo) para que no se vea el rectángulo */
  const funde = (T, f, lejos) => { const g = T.g, w = T.c.width, h = T.c.height; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out';
    for (const [x0, y0, x1, y1, rx, ry, rw, rh] of [[0, 0, f, 0, 0, 0, f, h], [w, 0, w - f, 0, w - f, 0, f, h], [0, h, 0, h - f, 0, h - f, w, f], ...(lejos ? [[0, 0, 0, f, 0, 0, w, f]] : [])]) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(rx, ry, rw, rh); }
    g.globalCompositeOperation = 'source-over'; return T; };
  CIELOX.pueblo = funde(pinta(P.X0, P.X1, P.Z0, P.Z1, 1), 160, false);
  CIELOX.centro = funde(pinta(P.C.X0, P.C.X1, P.C.Z0, P.C.Z1, 4), 90, true);
  CIELOX.comarca = comarcaPaintCB();
}
/* la comarca alrededor (12 × 5,5 km, gruesa): campos, bosques, lomas, el río que baja, carreteras con algún coche, cortijos y
   pueblos vecinos con sus luces, y la costa que sigue hacia los dos lados */
const COMARCA_CB = { X0: -6000, X1: 6000, Z0: -5000, Z1: 560 };
function comarcaPaintCB() { const C = COMARCA_CB, P = PUEBLO_CB, sc = .14, T = tex((C.X1 - C.X0) * sc, (C.Z1 - C.Z0) * sc, 1), g = T.g, r = mulberry32(2405); g.setTransform(sc, 0, 0, -sc, -C.X0 * sc, C.Z1 * sc);
  g.fillStyle = 'rgb(36,48,58)'; g.fillRect(C.X0, C.Z0, C.X1 - C.X0, C.Z1 - C.Z0);
  for (let i = 0; i < 1400; i++) { const cx = C.X0 + r() * (C.X1 - C.X0), cz = C.Z0 + r() * (C.Z1 - C.Z0), a = r() * PI, w = 80 + r() * 260, h = 60 + r() * 160; g.save(); g.translate(cx, cz); g.rotate(a); g.fillStyle = cssc(pick3(r, [[44, 58, 62], [40, 54, 52], [50, 58, 66], [34, 44, 54], [54, 62, 64], [46, 52, 70]]), .85); g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }
  /* lomas y montes: manchas grandes oscuras con el lado de la luna más claro */
  for (let i = 0; i < 90; i++) { const cx = C.X0 + r() * (C.X1 - C.X0), cz = C.Z0 + r() * (C.Z1 - C.Z0) * .85; if (Math.abs(cx) < 1300 && cz > -1200) continue; const rr = 300 + r() * 900, gr = g.createRadialGradient(cx + rr * .2, cz + rr * .2, 0, cx, cz, rr); gr.addColorStop(0, 'rgba(70,82,104,.35)'); gr.addColorStop(.5, 'rgba(22,30,40,.5)'); gr.addColorStop(1, 'rgba(22,30,40,0)'); g.fillStyle = gr; g.fillRect(cx - rr, cz - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 2600; i++) { const cx = C.X0 + r() * (C.X1 - C.X0), cz = C.Z0 + r() * (C.Z1 - C.Z0) * .9; if (Math.abs(cx) < 900 && cz > -800) continue; g.fillStyle = 'rgba(16,26,28,.8)'; g.beginPath(); g.arc(cx, cz, 10 + r() * 30, 0, TAU); g.fill(); }
  /* el río río arriba y las carreteras */ trazoCB(g, [[-6000, -2600], [-4200, -2000], [-2600, -1200], [-1600, -700], ...P.RIO], 30, 'rgb(34,46,82)');
  const ctras = [[[-1100, -380], [-2500, -900], [-4000, -1300], [-6000, -1500]], [[1100, -520], [2600, -1300], [4200, -2200], [6000, -2600]], [[-330, -900], [-500, -2200], [-300, -3600], [-700, -5000]], [[420, -900], [800, -2400], [1500, -3800]], [[-6000, 0], [-3000, -60], [-1100, 380]], [[1100, 360], [3000, 300], [6000, 500]]];
  ctras.forEach(c => trazoCB(g, c, 9, 'rgb(62,62,78)'));
  /* cortijos y pueblos vecinos con sus luces */
  const luz = (x, z, k) => { const gl = g.createRadialGradient(x, z, 0, x, z, 30 * k); gl.addColorStop(0, `rgba(255,214,150,${.5 * Math.min(1, k)})`); gl.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gl; g.fillRect(x - 30 * k, z - 30 * k, 60 * k, 60 * k); g.fillStyle = 'rgb(255,226,170)'; g.fillRect(x - 4, z - 4, 8, 8); };
  for (let i = 0; i < 160; i++) { const x = C.X0 + r() * (C.X1 - C.X0), z = C.Z0 + r() * (C.Z1 - C.Z0) * .9; if (Math.abs(x) < 1200 && z > -1000) continue; luz(x, z, .5 + r()); }
  for (const [vx, vz, n] of [[-4200, -1350, 40], [3300, -1650, 50], [-500, -3700, 30], [4800, 150, 35], [-4600, 60, 30]]) for (let i = 0; i < n; i++) { const a = r() * TAU, d = r() * r() * 260; luz(vx + Math.cos(a) * d, vz + Math.sin(a) * d * .7, .4 + r() * .5); }
  /* la costa: playa, espuma y el mar transparente (el de la pantalla se ve por debajo) */
  const band = (o0, o1) => { g.beginPath(); for (let x = C.X0; x <= C.X1; x += 40) g.lineTo(x, P.costa(x) + o0); for (let x = C.X1; x >= C.X0; x -= 40) g.lineTo(x, P.costa(x) + o1); g.closePath(); };
  band(-40, 0); g.fillStyle = 'rgb(118,120,140)'; g.fill(); band(0, 800); g.fillStyle = 'rgb(46,62,104)'; g.fill();
  g.beginPath(); for (let x = C.X0; x <= C.X1; x += 30) g.lineTo(x, P.costa(x) + 3); g.strokeStyle = 'rgba(230,236,250,.6)'; g.lineWidth = 10; g.stroke();
  g.save(); g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 10; k++) { band(8 + k * 8, 900); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill(); } band(90, 900); g.fillStyle = '#000'; g.fill(); g.restore();
  return T; }
/* la luna: disco con mares y el borde algo más oscuro */
function lunaPaintCB() { const S = spr([-100, -100, 100, 100], 1.6), g = S.g, r = mulberry32(2411);
  const gl = g.createRadialGradient(-20, -24, 6, 0, 0, 72); gl.addColorStop(0, 'rgb(255,252,236)'); gl.addColorStop(.8, 'rgb(240,236,214)'); gl.addColorStop(1, 'rgb(206,204,196)'); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, 72, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.arc(0, 0, 72, 0, TAU); g.clip();
  for (const [x, y, w, h, a] of [[-22, -18, 26, 18, .3], [10, -30, 20, 14, -.2], [18, 8, 30, 22, .5], [-30, 18, 18, 14, 0], [-4, 36, 14, 10, .2], [32, -8, 12, 18, .1]]) { g.fillStyle = 'rgba(150,154,170,.4)'; g.beginPath(); g.ellipse(x, y, w, h, a, 0, TAU); g.fill(); }
  for (let i = 0; i < 40; i++) { const x = (r() - .5) * 130, y = (r() - .5) * 130, rr = 1 + r() * 4; g.strokeStyle = 'rgba(140,140,150,.35)'; g.lineWidth = .8; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.stroke(); }
  g.restore(); CIELOX.luna = S; }
/* las nubes finas: manchas alargadas y deshilachadas (vistas desde arriba, de lado o de frente) */
function nubesPaintCB() { CIELOX.nubes = []; for (let k = 0; k < 4; k++) { const S = spr([-200, -60, 200, 60], 1), g = S.g, r = mulberry32(2420 + k);
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * 300, y = (r() - .5) * 40 * (1 - Math.abs(x) / 200), rx = 30 + r() * 60, ry = 8 + r() * 14, gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(.6, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore(); }
  CIELOX.nubes.push(S); } }
function cieloPaintCB() { if (CIELOX.ok) return; CIELOX.ok = 1; puebloPaintCB(); lunaPaintCB(); nubesPaintCB(); bandejaPaintCB(); sifonPaintCB(); }

/* =====================================================================
   EL FONDO EN PANTALLA: cielo, estrellas, luna, mar con su reguero (unidades de pantalla; o.rot inclina el mundo de fuera)
   ===================================================================== */
function cieloFondoCB(t, o = {}) { const ty = o.ty ?? CAM.ty, rot = o.rot || 0, X = SW / 2 + 400;
  T0(); ctx.save(); ctx.translate(0, ty); ctx.rotate(rot); ctx.translate(0, -ty);
  const g = ctx.createLinearGradient(0, -520, 0, ty); NOCHE_CB.cielo.forEach(([f, c]) => g.addColorStop(f, cssc(c))); ctx.fillStyle = g; ctx.fillRect(-X, -1400, 2 * X, ty + 1400);
  const m = ctx.createLinearGradient(0, ty, 0, ty + 700); NOCHE_CB.mar.forEach(([f, c]) => m.addColorStop(f, cssc(c))); ctx.fillStyle = m; ctx.fillRect(-X, ty, 2 * X, 1600);
  /* estrellas (se apagan cerca del horizonte) */
  for (let i = 0; i < 240; i++) { const x = (hsh(i, 1) - .5) * (SW + 200), y = -520 + hsh(i, 2) * (ty + 470), f = clamp((ty - 40 - y) / 260); if (f <= 0) continue; const tw = .6 + .4 * Math.sin(t * (1 + hsh(i, 4) * 3) + i), a = f * tw * (.35 + .65 * hsh(i, 3)), s = hsh(i, 5) < .08 ? 2.2 : 1.2;
    ctx.fillStyle = `rgba(255,252,236,${a.toFixed(3)})`; ctx.fillRect(x, y, s / U * 1.08, s / U * 1.08); }
  /* la luna grande arriba a la derecha y su halo */
  const lx = o.lunaX ?? SW * .3, ly = ty + (o.lunaY ?? -330), lr = o.lunaR ?? 64;
  { const h = ctx.createRadialGradient(lx, ly, lr * .8, lx, ly, lr * 4); h.addColorStop(0, 'rgba(220,230,255,.32)'); h.addColorStop(1, 'rgba(220,230,255,0)'); ctx.fillStyle = h; ctx.fillRect(lx - lr * 4, ly - lr * 4, lr * 8, lr * 8); }
  if (CIELOX.luna) ctx.drawImage(CIELOX.luna.c, lx - lr * 100 / 72, ly - lr * 100 / 72, lr * 200 / 72, lr * 200 / 72);
  /* la bruma clara del horizonte */ { const h = ctx.createLinearGradient(0, ty - 90, 0, ty + 50); h.addColorStop(0, 'rgba(170,180,226,0)'); h.addColorStop(.65, 'rgba(170,180,226,.35)'); h.addColorStop(1, 'rgba(170,180,226,0)'); ctx.fillStyle = h; ctx.fillRect(-X, ty - 90, 2 * X, 140); }
  /* el reguero de la luna en el mar: rayitas que tiemblan, más anchas cerca */
  for (let i = 0; i < 90; i++) { const v = hsh(i, 11), y = ty + 3 + v * v * 420, w = (4 + v * 70) * (.4 + hsh(i, 12)), x = lx + (hsh(i, 13) - .5) * (20 + v * 160) + Math.sin(t * 1.3 + i) * 3, a = (1 - v) * (.35 + .35 * Math.sin(t * 2.1 + i * 1.7));
    if (a <= .02) continue; ctx.fillStyle = `rgba(236,240,255,${a.toFixed(3)})`; ctx.fillRect(x - w / 2, y, w, 1.2 + v * 2); }
  ctx.restore(); T0(); return { lx, ly, lr, rot, ty }; }
/* el velo nocturno (multiplicado) */
function veloNocheCB(k = 1) { tint(NOCHE_CB.velo, NOCHE_CB.veloA * k); }
/* el halo de la luna en la capa de luz (se compone al final con «screen») */
function lunaLuzCB(F) { if (!F) return; const c = [F.lx, F.ly]; LGT(c[0], c[1], F.lr * 3.2, '200,214,255', .3); }

/* =====================================================================
   FUEGOS ARTIFICIALES LEJANOS · flores de chispas que se abren y caen, sin estado: cada ráfaga i nace en (k·P + fase) con su semilla
   pos(x, z, h) en el mundo → pantalla la da el llamador (proj); escala s en u/cm
   ===================================================================== */
function fuegosCB(t, proj, o = {}) { const n = o.n ?? 7, P = o.per ?? 3.2, cols = [[255, 120, 110], [255, 226, 120], [140, 220, 255], [180, 255, 160], [255, 160, 230], [255, 250, 240]], A = o.a ?? .7;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const ph = hsh(i, 41) * P, k = Math.floor((t + ph) / P), u = ((t + ph) / P - k) * P / 2.8; if (u > 1) continue;
    const sd = i * 13 + k * 7, x = (hsh(sd, 1) - .5) * (o.ancho ?? 90000), z = (hsh(sd, 2) - .3) * (o.hondo ?? 50000), h = (o.h0 ?? 4000) + hsh(sd, 3) * (o.h1 ?? 4000), R = (1100 + hsh(sd, 4) * 1100) * (o.k ?? 1), col = cols[(hsh(sd, 5) * cols.length) | 0], q = proj(x, z, h); if (!q) continue;
    const [px, py, s] = q, sube = .14; if (s * R < .4) continue;
    /* la estela que sube */ if (u < sube) { const f = u / sube, y0 = py + (1 - f) * 2400 * s; ctx.fillStyle = cssc(col, +(A * .7).toFixed(3)); ctx.fillRect(px - .6 / U, y0, 1.2 / U, Math.max(1 / U, 160 * s)); continue; }
    const v = (u - sube) / (1 - sube), m = 34, fade = Math.pow(1 - v, 1.6), cr = v > .6 ? (Math.sin(t * 40 + i) > 0 ? 1 : .4) : 1;
    for (let j = 0; j < m; j++) { const a = j / m * TAU + hsh(sd, j) * .25, sp = .75 + .25 * hsh(sd, j + 30);
      for (let q2 = 0; q2 < 3; q2++) { const vv = Math.max(0, v - q2 * .035), rr = R * sp * (1 - Math.pow(1 - Math.min(1, vv * 1.6), 3)), cx = px + Math.cos(a) * rr * s, cy = py + Math.sin(a) * rr * s * .92 + vv * vv * 900 * s, al = A * fade * cr * (q2 ? .35 / q2 : 1);
        if (al <= .02) continue; const d = Math.max((q2 ? 1.2 : 1.8) / U, (q2 ? 60 : 95) * s); ctx.fillStyle = cssc(q2 ? col : mixc(col, [255, 255, 255], .5), +al.toFixed(3)); ctx.fillRect(cx - d / 2, cy - d / 2, d, d); } }
    /* el resplandor de la flor */ if (v < .45) { const rg = R * 1.6 * s, gr = ctx.createRadialGradient(px, py, 0, px, py, rg); gr.addColorStop(0, cssc(col, +(.22 * A * (1 - v / .45)).toFixed(3))); gr.addColorStop(1, cssc(col, 0)); ctx.fillStyle = gr; ctx.fillRect(px - rg, py - rg, rg * 2, rg * 2); } }
  ctx.restore(); }

/* =====================================================================
   EL CIELO SOBRE ALMAGRE (la subida)
   ===================================================================== */
/* dónde cae el pueblo: un plano a alt metros por debajo, puesto delante a la distancia que deja la plaza a 280 u bajo el horizonte */
function puebloGeoCB(alt) { const y = alt * 100, dy = Math.max(500, y - CAM.y), D = dy * FOC * CAM.zoom / 280; return { y, dy, D, zP: CAM.z + D }; }
function drawCieloCB(t, o = {}) {
  lightsBegin(); T0(); SOL.on = 0;
  const alt = clamp(o.alt ?? 120, 20, 400), G = puebloGeoCB(alt), P = PUEBLO_CB, C = COMARCA_CB, F = cieloFondoCB(t, {});
  /* el pueblo: la comarca gruesa, el pueblo y, encima, el centro (más fino, con más tiras para que no escalone) */
  if (CIELOX.pueblo) { ctx.imageSmoothingEnabled = true;
    /* hplane reparte sus tiras por igual en todo el plano, también en lo que cae muy por debajo de la pantalla (cerca de la
       cámara): se pide el número que deja una tira cada k unidades en lo que se ve (las de fuera se saltan sin dibujar) */
    const plano = (T, x0, x1, z0, z1, k) => { if (!T) return; const a = PJ(0, G.y, Math.max(z0, CAM.z + 12))[1], b = PJ(0, G.y, z1)[1]; if (b > 520) return;
      hplane(T, x0, x1, z0, z1, G.y, { n: clamp(Math.ceil(Math.abs(a - b) / k), 4, 150000), noclip: true }); };
    plano(CIELOX.comarca, C.X0 * 100, C.X1 * 100, G.zP + C.Z0 * 100, G.zP + C.Z1 * 100, 10);
    plano(CIELOX.pueblo, P.X0 * 100, P.X1 * 100, G.zP + P.Z0 * 100, G.zP + P.Z1 * 100, 5);
    plano(CIELOX.centro, P.C.X0 * 100, P.C.X1 * 100, G.zP + P.C.Z0 * 100, G.zP + P.C.Z1 * 100, 3.5); }
  /* la proyección de un punto del pueblo (x, z en cm desde la plaza; h altura sobre el suelo) */
  const proj = (x, z, h) => { const zz = G.zP + z; if (zz - CAM.z < 50) return null; const p = PJ(x, G.y - h, zz); return [p[0], p[1], PS(zz)]; };
  /* la plaza y la calle Almagre: un resplandor que respira (capa de luz) */
  { const q = proj(0, 0, 0); if (q) LGT(q[0], q[1], 6500 * q[2], '255,214,150', .3 + .04 * Math.sin(t * 1.3)); }
  /* nubes finas por debajo, a la deriva con el viento */
  nubesBajasCB(t, G, { n: 16, f: .42, a: (.35 + .35 * seg(alt, 60, 260)) * (o.nubes ?? 1) });
  /* los fuegos de Nochevieja sobre el pueblo, lejos y suaves */
  fuegosCB(t, proj, { n: 9, per: 3.4, a: .95, ancho: 120000, hondo: 70000, h0: 3500, h1: 4500, k: 1.3 });
  if (o.items) o.items(put, t);
  flush();
  veloNocheCB();
  lunaLuzCB(F);
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1); }
/* nubes en un plano entre la cámara y el suelo (fracción f de la altura), proyectadas con la misma regla que el pueblo: hilachas
   finas que no se acercan demasiado (cerca serían manchas enormes) */
function nubesBajasCB(t, G, o = {}) { const n = o.n ?? 12, f = o.f ?? .5, yc = CAM.y + G.dy * (1 - f), Dc = G.D * (1 - f), v = (o.viento ?? .5) * 260;
  if (!CIELOX.nubes) return; const L = [];
  for (let i = 0; i < n; i++) { const span = 200000, x = ((hsh(i, 71) * span + t * v * (.6 + hsh(i, 72) * .8)) % span) - span / 2, z = CAM.z + Dc * (.75 + hsh(i, 73) * 2.6); L.push([x, z, i]); }
  L.sort((a, b) => b[1] - a[1]);
  for (const [x, z, i] of L) { const s = PS(z), p = PJ(x, yc, z), w = (12000 + hsh(i, 74) * 16000) * s, h = w * clamp(G.dy * (1 - f) / (z - CAM.z) * 1.3, .08, .3), S = CIELOX.nubes[i % CIELOX.nubes.length];
    if (p[0] + w / 2 < -SW / 2 || p[0] - w / 2 > SW / 2 || p[1] > 560) continue; ctx.globalAlpha = (o.a ?? .5) * clamp(((z - CAM.z) / Dc - .75) * 3);   /* las más cercanas aparecen poco a poco */ ctx.drawImage(S.c, p[0] - w / 2, p[1] - h / 2, w, h); }
  ctx.globalAlpha = 1; }

/* =====================================================================
   LA BANDEJA DEL GRAN SIFÓN (la cubierta)
   ===================================================================== */
function bandejaPaintCB() { const B = BAN, w = B.X1 - B.X0, d = B.Z1 - B.ZN;
  /* el suelo: chapa de acero cepillado en planchas, con remaches; el brillo lo pone el reflejo de cada cuadro */
  const T = tex(w, d, .7), g = T.g, r = mulberry32(2431); g.fillStyle = 'rgb(132,140,160)'; g.fillRect(0, 0, w, d);
  for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * d; g.fillStyle = `rgba(${r() < .5 ? '230,236,250' : '50,56,72'},${.04 + r() * .07})`; g.fillRect(x, y, .8, 30 + r() * 140); }
  for (let x = 0; x <= w; x += 140) { g.fillStyle = 'rgba(40,44,60,.55)'; g.fillRect(x - 1.2, 0, 2.4, d); g.fillStyle = 'rgba(230,236,250,.25)'; g.fillRect(x + 1.2, 0, 1.2, d); }
  for (let y = 0; y <= d; y += 220) { g.fillStyle = 'rgba(40,44,60,.55)'; g.fillRect(0, y - 1.2, w, 2.4); g.fillStyle = 'rgba(230,236,250,.22)'; g.fillRect(0, y + 1.2, w, 1.2); for (let x = 10; x < w; x += 35) { g.fillStyle = 'rgba(40,44,60,.5)'; g.beginPath(); g.arc(x, y + 8, 2, 0, TAU); g.fill(); g.fillStyle = 'rgba(240,244,255,.45)'; g.beginPath(); g.arc(x - .6, y + 7.4, .9, 0, TAU); g.fill(); } }
  /* el desgaste: un camino más pulido alrededor del mástil y manchas de agua seca */
  for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * d, rr = 20 + r() * 70, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(${r() < .5 ? '210,220,240' : '70,76,96'},.12)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  CIELOX.suelo = T;
  /* el canto de la bandeja (la chapa de los lados y de debajo) */
  CIELOX.bajo = matSteel(w, d, { seed: 2432, c: [70, 76, 92], d: .3 });
  /* el casco (opaco: así las tiras no dejan costuras): vidrio verde botella que refleja el cielo arriba, el agua dentro con
     burbujas, la malla en rombos, los brillos de la curva y SINERGIA S.A. */
  let Lc = 0; for (let i = 1; i < B.CASCO.length; i++) Lc += Math.hypot(B.CASCO[i][0] - B.CASCO[i - 1][0], B.CASCO[i][1] - B.CASCO[i - 1][1]);
  const ch = B.CASCO_Y[1] - B.CASCO_Y[0], C = tex(Lc, ch, .1), q = C.g, rr = mulberry32(2433), Y = y => y - B.CASCO_Y[0]; CIELOX.cascoL = Lc;
  const gv = q.createLinearGradient(0, 0, 0, ch); gv.addColorStop(0, 'rgb(66,92,130)'); gv.addColorStop(.12, 'rgb(84,130,132)'); gv.addColorStop(.2, 'rgb(150,206,190)'); gv.addColorStop(.26, 'rgb(60,118,96)'); gv.addColorStop(.55, 'rgb(38,96,80)'); gv.addColorStop(.85, 'rgb(26,72,64)'); gv.addColorStop(1, 'rgb(18,48,48)');
  q.fillStyle = gv; q.fillRect(0, 0, Lc, ch);
  /* el agua dentro: más clara bajo el nivel, la línea del nivel, burbujas quietas */ { const yl = Y(B.AGUA), wa = q.createLinearGradient(0, yl, 0, ch); wa.addColorStop(0, 'rgba(130,214,200,.45)'); wa.addColorStop(.3, 'rgba(80,170,160,.25)'); wa.addColorStop(1, 'rgba(30,100,110,.1)'); q.fillStyle = wa; q.fillRect(0, yl, Lc, ch - yl); q.fillStyle = 'rgba(220,255,245,.6)'; q.fillRect(0, yl - 4, Lc, 8);
    for (let i = 0; i < 900; i++) { const x = rr() * Lc, y = yl + rr() * (ch - yl), s = 3 + rr() * 14; q.strokeStyle = `rgba(220,255,245,${.15 + rr() * .3})`; q.lineWidth = 2.5; q.beginPath(); q.arc(x, y, s, 0, TAU); q.stroke(); } }
  /* facetas verticales del vidrio tallado */ for (let x = 0; x < Lc; x += 520) { q.fillStyle = 'rgba(255,255,255,.05)'; q.fillRect(x, 0, 160, ch); q.fillStyle = 'rgba(0,20,20,.12)'; q.fillRect(x + 360, 0, 120, ch); }
  /* los brillos largos de la curva */ for (const [y, a, hh] of [[Y(-2900), .5, 120], [Y(-2300), .25, 40], [Y(1100), .16, 90]]) { const hg = q.createLinearGradient(0, y - hh, 0, y + hh); hg.addColorStop(0, 'rgba(230,255,245,0)'); hg.addColorStop(.5, `rgba(230,255,245,${a})`); hg.addColorStop(1, 'rgba(230,255,245,0)'); q.fillStyle = hg; q.fillRect(0, y - hh, Lc, hh * 2); }
  /* las estrellas reflejadas arriba */ for (let i = 0; i < 160; i++) { q.fillStyle = `rgba(255,255,240,${.2 + rr() * .4})`; q.fillRect(rr() * Lc, rr() * Y(-2700), 6, 6); }
  /* la malla de alambre en rombos */ const S = 330; q.strokeStyle = 'rgba(30,44,48,.45)'; q.lineWidth = 9; q.beginPath(); for (let x = -ch; x < Lc + ch; x += S) { q.moveTo(x + 7, 0); q.lineTo(x + 7 + ch * .62, ch); q.moveTo(x + 7, 0); q.lineTo(x + 7 - ch * .62, ch); } q.stroke();
  q.strokeStyle = 'rgba(196,206,212,.8)'; q.lineWidth = 7; q.beginPath(); for (let x = -ch; x < Lc + ch; x += S) { q.moveTo(x, 0); q.lineTo(x + ch * .62, ch); q.moveTo(x, 0); q.lineTo(x - ch * .62, ch); } q.stroke();
  /* SINERGIA S.A. en el costado (letras grises de chapa) */ q.save(); q.font = '700 300px "Bebas Neue", sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = 'rgba(20,30,34,.5)'; q.fillText('SINERGIA  S.A.', 2600 + 12, Y(-900) + 12); q.fillStyle = 'rgb(168,176,186)'; q.fillText('SINERGIA  S.A.', 2600, Y(-900)); q.restore();
  CIELOX.casco = C; }
/* nubes en un plano del mundo a la altura yW (PJ: positiva hacia abajo), a la deriva: las de la bandeja, bajo la cubierta */
function nubesPlanoCB(t, yW, o = {}) { if (!CIELOX.nubes) return; const n = o.n ?? 18, v = (o.viento ?? .5) * 300, dy = yW - CAM.y; if (Math.abs(dy) < 200) return; const L = [];
  for (let i = 0; i < n; i++) { const span = 240000, x = ((hsh(i, 75) * span + t * v * (.6 + hsh(i, 76) * .8)) % span) - span / 2 + CAM.x, z = CAM.z + 9000 + hsh(i, 77) * 160000; L.push([x, z, i]); }
  L.sort((a, b) => b[1] - a[1]);
  for (const [x, z, i] of L) { const s = PS(z), p = PJ(x, yW, z), w = (16000 + hsh(i, 78) * 26000) * s, h = w * clamp(Math.abs(dy) / (z - CAM.z) * 1.4, .05, .35), S = CIELOX.nubes[i % CIELOX.nubes.length];
    if (p[0] + w / 2 < -SW / 2 - 200 || p[0] - w / 2 > SW / 2 + 200 || p[1] > 700 || p[1] < -700) continue; ctx.globalAlpha = (o.a ?? .6) * clamp((z - CAM.z - 9000) / 15000); ctx.drawImage(S.c, p[0] - w / 2, p[1] - h / 2, w, h); }
  ctx.globalAlpha = 1; }
/* el suelo cromado con lo que refleja: el cielo (más claro hacia el horizonte), la luna y el verde del casco */
function sueloBandejaCB(t, F, o) { const B = BAN;
  hplane(CIELOX.suelo, B.X0, B.X1, B.ZN, B.Z1, 0);
  const Q = poly3([[B.X0, 0, B.Z1], [B.X1, 0, B.Z1], [B.X1, 0, B.ZN], [B.X0, 0, B.ZN]]); if (!Q || CAM.y >= 0) return;
  ctx.save(); ctx.clip(Q); const e = PJ(0, 0, B.Z1)[1], g = ctx.createLinearGradient(0, e, 0, 520);
  g.addColorStop(0, 'rgba(176,186,230,.6)'); g.addColorStop(.3, 'rgba(110,124,186,.3)'); g.addColorStop(1, 'rgba(40,50,104,.25)'); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g; ctx.fillRect(-SW, e, 2 * SW, 600);
  ctx.globalCompositeOperation = 'screen';
  /* la luna reflejada: un reguero blando bajo la luna, que tiembla con el viento */ { const x = (F ? F.lx : SW * .3) * .9; for (let i = 0; i < 5; i++) { const yy = e + 30 + i * 70, rx = 40 + i * 26, ry = 22 + i * 10, gr = ctx.createRadialGradient(x, yy, 0, x, yy, rx); gr.addColorStop(0, `rgba(226,232,255,${(.22 - i * .03 + .03 * Math.sin(t * 1.7 + i)).toFixed(3)})`); gr.addColorStop(1, 'rgba(226,232,255,0)'); ctx.save(); ctx.translate(x, yy); ctx.scale(1, ry / rx); ctx.translate(-x, -yy); ctx.fillStyle = gr; ctx.fillRect(x - rx, yy - rx, rx * 2, rx * 2); ctx.restore(); } }
  /* el verde del casco a la izquierda */ { const h = ctx.createLinearGradient(-SW / 2, 0, 0, 0); h.addColorStop(0, `rgba(60,150,116,${(.32 * (.4 + .6 * (o.gas ?? 1))).toFixed(3)})`); h.addColorStop(1, 'rgba(60,150,116,0)'); ctx.fillStyle = h; ctx.fillRect(-SW / 2, e, SW / 2, 600); }
  ctx.restore(); }
/* la barandilla: tubo de arriba y de en medio, balaustres cada 100 (en tramos, para que la lista los ordene con la gente) */
function barandaTramoCB(a, b) { const cro = [206, 214, 230], R = BAN.RAIL, n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 100));
  for (let i = 0; i <= n; i++) { const x = lerp(a[0], b[0], i / n), z = lerp(a[1], b[1], i / n); cil3([x, 0, z], [x, -R, z], 2.6, cro, { shine: 1.2 }); }
  cil3([a[0], -R, a[1]], [b[0], -R, b[1]], 4.4, cro, { shine: 1.5 }); cil3([a[0], -R * .5, a[1]], [b[0], -R * .5, b[1]], 2.4, cro, { shine: 1.1 }); }
/* la palanca-mástil: columna cromada, la rótula, el brazo hacia −x y la bola de baquelita negra; p 0 (arriba) … 1 (bajada);
   arriba, un banderín de Sinergia que ondea con el viento */
function mastilCB(t, p, vi = .5) { const [mx, mz, mh] = BAN.MASTIL, cro = [206, 214, 230], an = lerp(.16, -.62, clamp(p)), tip = [mx - Math.cos(an) * BAN.BRAZO, -(mh + Math.sin(an) * BAN.BRAZO), mz];
  { const P = poly3(anilloCB(mx, -.5, mz, 52, 20)); if (P) { ctx.fillStyle = 'rgba(20,24,40,.45)'; ctx.fill(P); } }
  cil3([mx, 0, mz], [mx, -10, mz], 40, [150, 158, 172], { shine: 1 }); cil3([mx, -10, mz], [mx, -24, mz], 28, cro, { shine: 1.2 }); cil3([mx, -24, mz], [mx, -mh, mz], 15, cro, { shine: 1.5 });
  /* el banderín */ { const fz = mz, top = -mh - 70; cil3([mx, -mh, mz], [mx, top, mz], 3, cro); const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8, wv = Math.sin(t * (5 + vi * 4) - u * 5) * 8 * u * (.5 + vi); pts.push(PJ(mx + u * 70, top + 4 + u * 9 + wv, fz + wv * .3)); } for (let i = 8; i >= 0; i--) { const u = i / 8, wv = Math.sin(t * (5 + vi * 4) - u * 5) * 8 * u * (.5 + vi); pts.push(PJ(mx + u * 70, top + 26 - u * 9 + wv, fz + wv * .3)); }
    if (fz - CAM.z > 20) { ctx.fillStyle = 'rgb(150,156,170)'; ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgb(60,64,80)'; ctx.lineWidth = Math.max(.6 / U, 1.5 * PS(fz)); ctx.stroke(); } }
  /* la rótula y el brazo */ const piv = [mx, -mh - 4, mz]; cil3([mx - 20, -mh - 4, mz], [mx + 20, -mh - 4, mz], 24, [170, 178, 194], { shine: 1.4 });
  cil3(piv, [mx + 40 * Math.cos(an), -(mh + 4) + 40 * Math.sin(an), mz], 11, cro, { shine: 1.2 }); cil3(piv, tip, 11, cro, { shine: 1.5 });
  if (mz - CAM.z < 20) return; const b = PJ(tip[0], tip[1], tip[2]), s = PS(mz), R = BAN.BOLA * s, g = ctx.createRadialGradient(b[0] - R * .35, b[1] - R * .4, R * .05, b[0], b[1], R); g.addColorStop(0, 'rgb(150,154,172)'); g.addColorStop(.22, 'rgb(46,44,54)'); g.addColorStop(1, 'rgb(8,8,12)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b[0], b[1], R, 0, TAU); ctx.fill(); }
/* el cromo de una esfera vista de lejos: cielo arriba, una franja blanca en el horizonte, oscuro debajo y el reflejo del suelo */
function cromoBolaCB(cx, cy, rx, ry) { ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.clip(); const g = ctx.createLinearGradient(0, cy - ry, 0, cy + ry);
  g.addColorStop(0, 'rgb(120,140,200)'); g.addColorStop(.35, 'rgb(190,204,240)'); g.addColorStop(.47, 'rgb(250,252,255)'); g.addColorStop(.52, 'rgb(70,76,104)'); g.addColorStop(.75, 'rgb(130,138,170)'); g.addColorStop(1, 'rgb(60,64,90)'); ctx.fillStyle = g; ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
  const e = ctx.createRadialGradient(cx - rx * .1, cy - ry * .1, Math.min(rx, ry) * .55, cx, cy, Math.max(rx, ry)); e.addColorStop(0, 'rgba(20,24,40,0)'); e.addColorStop(1, 'rgba(20,24,40,.55)'); ctx.fillStyle = e; ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(cx + rx * .25, cy - ry * .55, rx * .12, ry * .07, -.3, 0, TAU); ctx.fill(); ctx.restore(); }
/* la cabeza cromada a proa (a la izquierda): la cúpula, el cuello y el pitorro curvo hacia la cubierta */
function cabezaBandejaCB(t) { const [hx, hy, hz] = BAN.CABEZA, [px, py, pz] = BAN.PIT, cro = [214, 222, 240];
  if (hz - CAM.z < 30) return; const c = PJ(hx, -hy, hz), s = PS(hz), R = 640 * s;
  cromoBolaCB(c[0], c[1], R, R * .92);
  cil3([hx + 380, -hy + 240, hz - 120], [px - 60, -py - 40, pz + 40], 70, cro, { shine: 1.5 }); cil3([px - 70, -py - 40, pz + 40], [px, -py, pz], 52, cro, { shine: 1.5 });
  const q = PJ(px, -py, pz), sq = PS(pz); ctx.fillStyle = 'rgb(30,32,44)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 30 * sq, 40 * sq, .3, 0, TAU); ctx.fill(); }
/* el casco: la pared de vidrio curva a la izquierda y al fondo (de lejos a cerca, opaca), con las burbujas que suben dentro;
   sin gas se apaga: un velo gris por encima y menos burbujas */
function cascoBandejaCB(t, gas) { const B = BAN, T = CIELOX.casco; if (!T) return; const C = B.CASCO, us = [0]; for (let i = 1; i < C.length; i++) us.push(us[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]));
  /* tiras afines (texStrip) del mismo ancho en pantalla, de lejos a cerca: vplaneC con sus triángulos recortados y sus mipmaps
     de CPU costaba 200 ms por cuadro en Chromium sin GPU; las costuras no se ven porque el casco es opaco y las tiras se solapan */
  const yT = B.CASCO_Y[0], yB = B.CASCO_Y[1], mate = [];
  for (let i = C.length - 1; i >= 1; i--) { let a = C[i - 1], b = C[i], ua = us[i - 1], ub = us[i]; const zm = CAM.z + 20; if (a[1] < zm && b[1] < zm) continue;
    if (a[1] < zm) { const f = (zm - a[1]) / (b[1] - a[1]); a = [lerp(a[0], b[0], f), zm]; ua = lerp(ua, ub, f); } if (b[1] < zm) { const f = (zm - a[1]) / (b[1] - a[1]); b = [lerp(a[0], b[0], f), zm]; ub = lerp(ua, ub, f); }
    const xa = PJ(a[0], 0, a[1])[0], xb = PJ(b[0], 0, b[1])[0]; if (Math.max(xa, xb) < -SW / 2 - 10 || Math.min(xa, xb) > SW / 2 + 10) continue;
    const n = clamp(Math.ceil(Math.abs(xa - xb) / 22), 1, 60), dA = a[1] - CAM.z, dB = b[1] - CAM.z, fw = s => s * dA / (dB - s * (dB - dA));
    for (let k = 0; k < n; k++) { const f0 = fw(k / n), f1 = fw(Math.min(1, (k + 1) / n)), x0 = lerp(a[0], b[0], f0), z0 = lerp(a[1], b[1], f0), x1 = lerp(a[0], b[0], f1), z1 = lerp(a[1], b[1], f1);
      const e0 = PJ(x0, yT, z0), e1 = PJ(x1, yT, z1); if (Math.max(e0[0], e1[0]) < -SW / 2 - 4 || Math.min(e0[0], e1[0]) > SW / 2 + 4) continue;
      const ov = (e1[0] > e0[0] ? 1 : -1) * .9 / U, u0 = lerp(ua, ub, f0) / CIELOX.cascoL, u1 = lerp(ua, ub, f1) / CIELOX.cascoL;
      ctx.imageSmoothingEnabled = PS(z0) * U * 10 > 1.7;   /* lejos, sin suavizar (es más barato); de cerca, suavizado */
      /* en tres trozos de alto: el paralelogramo de cada uno se apoya en su propio borde de arriba (menos dientes en las franjas) */
      for (let j = 0; j < 3; j++) { const ya = lerp(yT, yB, j / 3), yb = lerp(yT, yB, (j + 1) / 3), p0 = PJ(x0, ya, z0), p1 = PJ(x1, ya, z1), p2 = PJ(x0, yb, z0); if (Math.min(p0[1], p1[1]) > 520 || p2[1] < -520) continue;
        texStrip(T, u0, u1, j / 3, (j + 1) / 3, [p0[0] - ov, p0[1]], [p1[0] + ov, p1[1]], [p2[0] - ov, p2[1]], .6); }
      if (gas < .98) { const p3 = PJ(x1, yB, z1), p2 = PJ(x0, yB, z0), Q = [[e0[0] - ov, e0[1]], [e1[0] + ov, e1[1]], [p3[0] + ov, p3[1]], [p2[0] - ov, p2[1]]], ar = (Q[1][0] - Q[0][0]) * (Q[3][1] - Q[0][1]) - (Q[3][0] - Q[0][0]) * (Q[1][1] - Q[0][1]); mate.push(ar < 0 ? Q.reverse() : Q); } } }
  ctx.imageSmoothingEnabled = true;
  /* sin gas: un velo gris sobre todas las tiras (unión con la regla nonzero: orientadas igual, no se suman) */
  if (mate.length) { ctx.fillStyle = `rgba(116,134,140,${(.55 * (1 - gas)).toFixed(3)})`; ctx.beginPath(); for (const Q of mate) { ctx.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i < 4; i++) ctx.lineTo(Q[i][0], Q[i][1]); ctx.closePath(); } ctx.fill(); }
  /* las burbujas que suben dentro del agua del casco */
  if (gas > .02) for (let i = 0; i < 50; i++) { const k = hsh(i, 81) * 5.5, j = Math.floor(k), f = k - j, a = C[j], b = C[j + 1], x = lerp(a[0], b[0], f), z = lerp(a[1], b[1], f) + 30, uu = ((t * (.05 + hsh(i, 82) * .07) * (.4 + gas)) + hsh(i, 83)) % 1, y = lerp(1600, B.AGUA + 60, uu);
    if (z - CAM.z < 40) continue; const p = PJ(x, y, z), r = (14 + hsh(i, 84) * 40) * PS(z); ctx.strokeStyle = `rgba(220,255,245,${(.55 * gas * Math.sin(uu * PI)).toFixed(3)})`; ctx.lineWidth = Math.max(.6 / U, r * .18); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.stroke(); } }
/* el foco de proa: un haz que sale de la cabeza y barre el cielo (ang en radianes alrededor de la diagonal hacia arriba a la derecha) */
function focoBandejaCB(ang, k = 1) { const [hx, hy, hz] = BAN.CABEZA; if (hz - CAM.z < 30 || k < .02) return; const p = PJ(hx + 300, -hy - 420, hz), a = -PI * .2 + ang, L = 2600;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [w, al] of [[.11, .05], [.065, .07], [.03, .1]]) { const g = ctx.createLinearGradient(p[0], p[1], p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); g.addColorStop(0, `rgba(255,248,224,${(al * k).toFixed(3)})`); g.addColorStop(.5, `rgba(255,248,224,${(al * .5 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,248,224,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a - w) * L, p[1] + Math.sin(a - w) * L); ctx.lineTo(p[0] + Math.cos(a + w) * L, p[1] + Math.sin(a + w) * L); ctx.closePath(); ctx.fill(); }
  ctx.restore(); LGT(p[0], p[1], 700 * PS(hz), '255,244,220', .4 * k); }
/* la red de popa: la cara de atrás (antes de las burbujas) y la de delante (después), rombos de alambre con un velo fino */
function redBandejaCB(t, cara, o = {}) { const R = BAN.RED, n = 16, m = 8, sway = Math.sin(t * .7) * 20 * (o.viento ?? .5), pts = [];
  for (let j = 0; j <= m; j++) { const v = j / m, row = []; for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(R.x0, R.x1, u) * (1 - .25 * v) + sway * v, bag = Math.sin(u * PI), y = R.hondo * v * (.6 + .4 * bag) + (cara ? 0 : 80 * v * bag), z = lerp(R.z0, R.z1, v) + (cara ? 0 : 250 * v * bag) - (cara ? 120 * bag * Math.sin(v * PI) : 0); row.push([x, y, z]); } pts.push(row); }
  if (pts[0][0][2] - CAM.z < 20) return;
  const P = pts.map(r => r.map(p => PJ(p[0], p[1], p[2])));
  ctx.save(); if (cara) { ctx.fillStyle = 'rgba(200,214,240,.07)'; ctx.beginPath(); P[0].forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = n; i >= 0; i--) ctx.lineTo(P[m][i][0], P[m][i][1]); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = cara ? 'rgba(206,214,230,.85)' : 'rgba(150,160,180,.5)'; ctx.lineWidth = Math.max(.8 / U, 2.2 * PS(R.z0)); ctx.beginPath();
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = P[j][i], b = P[j + 1][i + 1], c = P[j][i + 1], d = P[j + 1][i]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); } ctx.stroke();
  if (cara) { ctx.strokeStyle = 'rgba(220,226,240,.9)'; ctx.lineWidth = Math.max(1 / U, 4 * PS(R.z0)); ctx.beginPath(); P[0].forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  ctx.restore(); }
function drawBandejaCB(t, o = {}) {
  lightsBegin(); T0(); SOL.on = 0;
  const B = BAN, esc = clamp(o.escora ?? 0, -1, 1), gas = clamp(o.gas ?? 1), alt = o.alt ?? 300, vi = o.viento ?? .5, rot = esc * .1;
  const F = cieloFondoCB(t, { rot, lunaX: SW * .3, lunaY: -300 });
  /* lo de fuera, inclinado con la escora: fuegos lejísimos sobre la costa y las nubes por debajo de la cubierta (a 200 y 120 m) */
  T0(); ctx.save(); ctx.translate(0, CAM.ty); ctx.rotate(rot); ctx.translate(0, -CAM.ty);
  { const yS = alt * 100; fuegosCB(t, (x, z, h) => { const zz = CAM.z + 180000 + z; const p = PJ(x * 2.4, yS - h, zz); return [p[0], p[1], PS(zz)]; }, { n: 6, per: 3.8, a: .55, ancho: 200000, hondo: 60000, h0: 6000, h1: 6000, k: 5 });
    nubesPlanoCB(t, (alt - 200) * 100, { n: 28, a: .7, viento: vi }); nubesPlanoCB(t, (alt - 120) * 100, { n: 10, a: .4, viento: vi * .7 }); }
  ctx.restore(); T0();
  /* el casco a la espalda y el foco que barre */
  cascoBandejaCB(t, gas); if (o.foco) focoBandejaCB(o.foco, 1);
  /* lo que la escena pone más allá de la popa va antes del suelo (la cubierta lo tapa); lo demás, después */
  const lejos = [], cerca = [], putB = (z, f) => (z > B.Z1 + 1 ? lejos : cerca).push([z, f]);
  if (o.items) o.items(putB, t);
  lejos.push([2700, () => redBandejaCB(t, 0, o)], [1530, () => redBandejaCB(t, 1, o)]);
  lejos.sort((a, b) => b[0] - a[0]); for (const [, f] of lejos) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  /* la cubierta */
  sueloBandejaCB(t, F, o);
  if (CAM.y > 0) hplane(CIELOX.bajo, B.X0, B.X1, B.ZN, B.Z1, 30);
  for (const sx of [B.X0, B.X1]) { if ((sx < 0 && CAM.x < sx) || (sx > 0 && CAM.x > sx)) vplaneC(CIELOX.bajo, [sx, B.ZN], [sx, B.Z1], 0, 30, { strips: true }); }
  /* barandilla: de popa (en tramos) y de los lados */
  for (let x = B.X0; x < B.X1; x += 200) cerca.push([B.Z1, () => barandaTramoCB([x, B.Z1], [x + 200, B.Z1])]);
  for (let z = B.ZN; z < B.Z1; z += 200) for (const sx of [B.X0, B.X1]) cerca.push([z + 100, () => barandaTramoCB([sx, z], [sx, z + 200])]);
  cerca.push([B.MASTIL[1], () => mastilCB(t, o.palanca ?? 0, vi)], [BAN.CABEZA[2], () => cabezaBandejaCB(t)]);
  cerca.sort((a, b) => b[0] - a[0]); for (const [, f] of cerca) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  veloNocheCB(.85);
  lunaLuzCB(F);
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1); }

/* =====================================================================
   EL GRAN SIFÓN VISTO DE FUERA · sprite (en metros ×100 = cm), proa a −x; el ancla (0, 0) es el centro del casco
   ===================================================================== */
const SIF_CB = { L: 5200, R: 820, CAB: 900 };
function sifonPintaCB(g, o) { const { L, R } = SIF_CB, modo = o.modo, lleno = modo === 'lleno', x0 = -L / 2, x1 = L / 2, r = mulberry32(2441);
  const body = new Path2D(); body.moveTo(x0 + 500, -R); body.lineTo(x1 - 260, -R); body.quadraticCurveTo(x1, -R, x1, -R + 260); body.lineTo(x1, R - 260); body.quadraticCurveTo(x1, R, x1 - 260, R); body.lineTo(x0 + 500, R); body.bezierCurveTo(x0 + 120, R, x0 + 60, R * .45, x0 - 60, R * .4); body.lineTo(x0 - 60, -R * .4); body.bezierCurveTo(x0 + 60, -R * .45, x0 + 120, -R, x0 + 500, -R); body.closePath();
  /* el vidrio: sombreado de cilindro (brillo arriba, oscuro abajo); lleno es verde botella con el agua dentro, sin gas es claro y deja ver el cielo */
  const gv = g.createLinearGradient(0, -R, 0, R), A = lleno ? 1 : modo === 'varado' ? .62 : .7, col = lleno ? [[0, [70, 140, 110]], [.12, [190, 240, 214]], [.22, [70, 150, 116]], [.6, [36, 104, 82]], [1, [16, 56, 48]]] : (modo === 'varado' ? [[0, [96, 170, 136]], [.1, [226, 250, 236]], [.2, [104, 178, 146]], [.6, [70, 136, 112]], [1, [40, 90, 80]]] : [[0, [150, 190, 176]], [.12, [226, 246, 236]], [.22, [150, 196, 180]], [.6, [112, 160, 146]], [1, [70, 110, 104]]]);
  col.forEach(([f, c]) => gv.addColorStop(f, cssc(c, A))); g.fillStyle = gv; g.fill(body);
  g.save(); g.clip(body);
  if (lleno) { const wl = -R * .2; const wg = g.createLinearGradient(0, wl, 0, R); wg.addColorStop(0, 'rgba(140,230,214,.4)'); wg.addColorStop(1, 'rgba(40,120,120,.15)'); g.fillStyle = wg; g.fillRect(x0 - 100, wl, L + 200, R * 2); g.fillStyle = 'rgba(230,255,248,.6)'; g.fillRect(x0 - 100, wl - 8, L + 200, 14);
    for (let i = 0; i < 320; i++) { const x = x0 + r() * L, y = wl + r() * (R - wl), s = 8 + r() * 34; g.strokeStyle = `rgba(226,255,246,${.2 + r() * .45})`; g.lineWidth = 5; g.beginPath(); g.arc(x, y, s, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(x - s * .35, y - s * .35, s * .22, 0, TAU); g.fill(); } }
  else if (modo === 'varado') { /* un poco de agua de mar dentro, al fondo */ const wl = R * .25; g.fillStyle = 'rgba(70,110,130,.45)'; g.fillRect(x0 - 100, wl, L + 200, R); g.fillStyle = 'rgba(230,240,250,.5)'; g.fillRect(x0 - 100, wl - 6, L + 200, 10); }
  /* facetas del vidrio tallado */ for (let x = x0 + 300; x < x1; x += 420) { g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x, -R, 120, 2 * R); g.fillStyle = 'rgba(0,30,20,.1)'; g.fillRect(x + 260, -R, 90, 2 * R); }
  /* la malla de alambre en rombos (con su sombra) */ const S = modo === 'varado' ? 240 : 340; for (const [c, dx, w] of [['rgba(20,40,40,.4)', 14, 16], [lleno ? 'rgba(206,214,220,.85)' : 'rgba(190,198,204,.8)', 0, 14]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let x = x0 - 2 * R; x < x1 + 2 * R; x += S) { g.moveTo(x + dx, -R); g.lineTo(x + dx + 2 * R * .55, R); g.moveTo(x + dx, -R); g.lineTo(x + dx - 2 * R * .55, R); } g.stroke(); }
  /* SINERGIA S.A. */ g.save(); g.font = '700 300px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(20,30,34,.45)'; const ly = modo === 'varado' ? -R * .62 : R * .3; g.fillText('SINERGIA  S.A.', 316, ly + 16); g.fillStyle = 'rgb(176,182,192)'; g.fillText('SINERGIA  S.A.', 300, ly); g.restore();
  /* los cantos del vidrio más oscuros y verdes (se ve más espesor de vidrio de canto) */ { const fr = g.createLinearGradient(0, -R, 0, R); fr.addColorStop(0, 'rgba(20,70,56,.55)'); fr.addColorStop(.1, 'rgba(20,70,56,0)'); fr.addColorStop(.85, 'rgba(20,70,56,0)'); fr.addColorStop(1, 'rgba(20,70,56,.6)'); g.fillStyle = fr; g.fillRect(x0 - 100, -R, L + 200, 2 * R); }
  /* el brillo largo de arriba y el reflejo del suelo abajo */ const hl = g.createLinearGradient(0, -R, 0, -R * .4); hl.addColorStop(0, 'rgba(255,255,255,0)'); hl.addColorStop(.4, `rgba(244,255,250,${lleno ? .6 : .5})`); hl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(x0, -R, L, R * .6);
  g.fillStyle = 'rgba(255,255,255,.3)'; for (let x = x0 + 700; x < x1 - 200; x += 900) g.fillRect(x, -R * .82, 260, 26);
  g.restore();
  g.strokeStyle = lleno ? 'rgba(14,40,34,.7)' : 'rgba(60,90,84,.7)'; g.lineWidth = 14; g.stroke(body);
  const cro = (y0, y1) => { const c = g.createLinearGradient(0, y0, 0, y1); c.addColorStop(0, 'rgb(140,160,210)'); c.addColorStop(.38, 'rgb(214,224,248)'); c.addColorStop(.48, 'rgb(255,255,255)'); c.addColorStop(.53, 'rgb(80,86,112)'); c.addColorStop(.78, 'rgb(140,148,176)'); c.addColorStop(1, 'rgb(60,64,88)'); return c; };
  /* la base de la botella (popa): aro cromado */ g.fillStyle = cro(-R, R); g.beginPath(); g.roundRect(x1 - 60, -R + 80, 90, 2 * R - 160, 30); g.fill();
  /* la cabeza cromada a proa: cuello, cúpula, el pitorro curvado hacia abajo y la palanca encima como aleta */
  const hx = x0 - 60;
  g.fillStyle = cro(-R * .5, R * .5); g.beginPath(); g.roundRect(hx - 160, -R * .5, 240, R, 40); g.fill(); for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(40,44,60,.35)'; g.fillRect(hx - 150 + k * 60, -R * .5, 10, R); }
  g.fillStyle = cro(-560, 560); g.beginPath(); g.moveTo(hx - 140, -540); g.bezierCurveTo(hx - 520, -580, hx - 920, -380, hx - 940, 40); g.bezierCurveTo(hx - 920, 390, hx - 540, 530, hx - 140, 510); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,44,60,.6)'; g.lineWidth = 10; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(hx - 560, -330, 120, 40, -.4, 0, TAU); g.fill();
  /* el pitorro: un tubo curvo que sale de la cúpula hacia proa y abajo */ g.lineCap = 'round'; g.strokeStyle = 'rgb(70,76,100)'; g.lineWidth = 170; g.beginPath(); g.moveTo(hx - 700, 130); g.quadraticCurveTo(hx - 1160, 170, hx - 1260, 540); g.stroke(); g.strokeStyle = cro(0, 640); g.lineWidth = 150; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 26; g.beginPath(); g.moveTo(hx - 700, 92); g.quadraticCurveTo(hx - 1130, 120, hx - 1222, 470); g.stroke(); g.fillStyle = 'rgb(26,28,38)'; g.beginPath(); g.ellipse(hx - 1262, 560, 66, 30, .15, 0, TAU); g.fill();
  /* la palanca encima, como una aleta, con la bola negra */ g.fillStyle = cro(-1100, -480); g.beginPath(); g.moveTo(hx - 320, -510); g.lineTo(hx - 40, -580); g.lineTo(hx + 720, -1060); g.lineTo(hx + 780, -980); g.lineTo(hx + 100, -470); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,44,60,.6)'; g.lineWidth = 8; g.stroke();
  { const bg = g.createRadialGradient(hx + 730, -1050, 10, hx + 760, -1020, 95); bg.addColorStop(0, 'rgb(140,144,160)'); bg.addColorStop(.3, 'rgb(40,38,46)'); bg.addColorStop(1, 'rgb(6,6,10)'); g.fillStyle = bg; g.beginPath(); g.arc(hx + 760, -1020, 95, 0, TAU); g.fill(); }
  /* la escalerilla que cuelga del pitorro */ g.lineCap = 'butt'; g.strokeStyle = 'rgb(150,150,164)'; g.lineWidth = 14; g.beginPath(); g.moveTo(hx - 1310, 590); g.lineTo(hx - 1330, 1340); g.moveTo(hx - 1210, 590); g.lineTo(hx - 1230, 1340); for (let y = 650; y < 1340; y += 90) { g.moveTo(hx - 1315, y); g.lineTo(hx - 1215, y); } g.stroke();
  /* la góndola bajo la proa con dos ventanillas (las encendidas van encima) */ g.fillStyle = cro(R - 40, R + 300); g.beginPath(); g.roundRect(x0 + 300, R - 40, 900, 330, 120); g.fill(); g.fillStyle = 'rgba(40,44,60,.5)'; g.fillRect(x0 + 340, R + 250, 820, 16); g.fillStyle = 'rgb(30,34,48)'; for (const wx of [x0 + 480, x0 + 820]) { g.beginPath(); g.roundRect(wx, R + 60, 180, 120, 40); g.fill(); }
  /* el foco en la proa de la góndola */ g.fillStyle = 'rgb(60,64,80)'; g.beginPath(); g.arc(x0 + 300, R + 180, 70, 0, TAU); g.fill(); g.fillStyle = 'rgb(220,220,200)'; g.beginPath(); g.arc(x0 + 290, R + 180, 44, 0, TAU); g.fill();
  /* la bandeja arriba, a popa: la cubierta cromada con su barandilla y la palanca-mástil */ g.fillStyle = cro(-R - 80, -R + 10); g.fillRect(300, -R - 70, 1700, 80); g.strokeStyle = 'rgb(214,220,234)'; g.lineWidth = 12; g.beginPath(); g.moveTo(300, -R - 190); g.lineTo(2000, -R - 190); for (let x = 300; x <= 2000; x += 100) { g.moveTo(x, -R - 70); g.lineTo(x, -R - 190); } g.stroke();
  g.strokeStyle = 'rgb(214,220,234)'; g.lineWidth = 30; g.beginPath(); g.moveTo(1300, -R - 70); g.lineTo(1300, -R - 470); g.lineTo(1000, -R - 430); g.stroke(); g.fillStyle = 'rgb(16,16,22)'; g.beginPath(); g.arc(1000, -R - 430, 36, 0, TAU); g.fill(); }
function sifonPaintCB() { const { L, R } = SIF_CB, box = [-L / 2 - 1500, -R - 1200, L / 2 + 200, R + 1400];
  for (const [k, modo, d] of [['sifon', 'lleno', .26], ['sifonMate', 'mate', .26], ['sifonVarado', 'varado', .4]]) { const S = spr(box, d); sifonPintaCB(S.g, { modo }); CIELOX[k] = S; } }
/* el foco que barre: un cono de luz desde la góndola */
function focoSifonCB(x, y, z, ang, k, s) { const p = PJ(x, -y, z), L = 9000 * s, w = .16; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const a = PI / 2 + ang, g = ctx.createLinearGradient(p[0], p[1], p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); g.addColorStop(0, `rgba(255,248,220,${(.35 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,248,220,0)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a - w) * L, p[1] + Math.sin(a - w) * L); ctx.lineTo(p[0] + Math.cos(a + w) * L, p[1] + Math.sin(a + w) * L); ctx.closePath(); ctx.fill(); ctx.restore(); }
function granSifonCB(t, x, y, z, o = {}) { if (z - CAM.z < 30 || !CIELOX.sifon) return; const k = o.k ?? 1, gas = clamp(o.gas ?? 1), s = PS(z) * k, { L, R } = SIF_CB;
  if (o.varado) { const yy = y - 350 * k, p = PJ(x, -yy, z), wl = PJ(x, -y, z)[1];
    /* recorta lo que queda bajo el agua (en horizontal, antes de inclinar el casco) */ ctx.save(); ctx.beginPath(); ctx.rect(-SW, -2000, 2 * SW, wl + 2000 + 6 * s); ctx.clip();
    ctx.translate(p[0], p[1]); ctx.rotate(-.05); ctx.translate(-p[0], -p[1]); bill(CIELOX.sifonVarado, x, -yy, z, { k }); ctx.restore();
    /* la espuma en la línea del agua */ for (let i = 0; i < 26; i++) { const u = i / 25, xx = x + (u - .5) * (L + 1400) * k, q = PJ(xx, Math.sin(t * 1.4 + i) * 6, z - 300 * Math.sin(u * PI)), w = (90 + hsh(i, 1) * 160) * s; ctx.fillStyle = `rgba(250,246,240,${(.5 + .3 * Math.sin(t * 2 + i)).toFixed(3)})`; ctx.fillRect(q[0] - w / 2, q[1] - 2 * s, w, Math.max(1 / U, 8 * s)); }
    return; }
  bill(CIELOX.sifon, x, -y, z, { k }); if (gas < 1) bill(CIELOX.sifonMate, x, -y, z, { k, a: 1 - gas });
  /* las ventanillas encendidas de la góndola y su luz */
  const luz = o.luz ?? 1; if (luz > .01) for (const wx of [-L / 2 + 570, -L / 2 + 910]) { const q = PJ(x + wx * k, -(y - R - 120) * 1, z); ctx.fillStyle = `rgba(255,220,150,${(.9 * luz).toFixed(3)})`; ctx.beginPath(); ctx.roundRect(q[0] - 90 * s, q[1] - 60 * s, 180 * s, 120 * s, 40 * s); ctx.fill(); LGT(q[0], q[1], 500 * s, '255,214,150', .25 * luz); }
  /* el foco de proa (0 o sin dar: apagado) */ if (o.foco && luz > .01) focoSifonCB(x - (L / 2 - 750) * k, y - R - 300 * k, z, o.foco, luz, s);
  /* la red colgando con sus burbujas */ const red = clamp(o.red ?? 0); if (red > .01) { const top = y - R * .9 * k, hang = 1500 * red * k, w = 1900 * k, n = 10, m = 6, P = [];
    for (let j = 0; j <= m; j++) { const v = j / m, row = []; for (let i = 0; i <= n; i++) { const u = i / n; row.push(PJ(x + 300 * k + (u - .5) * w * (1 - .35 * v), -(top - hang * v - Math.sin(u * PI) * 200 * v * k), z)); } P.push(row); }
    ctx.strokeStyle = 'rgba(200,208,222,.32)'; ctx.lineWidth = Math.max(.8 / U, 9 * s); ctx.beginPath(); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = P[j][i], b = P[j + 1][i + 1], c = P[j][i + 1], d = P[j + 1][i]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); } ctx.stroke();
    const nb = o.burbujas ?? 0; for (let i = 0; i < nb; i++) { const u = .15 + hsh(i, 91) * .7, v = .3 + hsh(i, 92) * .6, bx = x + 300 * k + (u - .5) * w * (1 - .35 * v), by = top - hang * v - Math.sin(u * PI) * 200 * v * k + 120 * k, r = (90 + hsh(i, 93) * 90) * k;
      if (typeof burbujaCB === 'function') burbujaCB(t, bx, by, z - 1, r, { a: .9 }); else { const q = PJ(bx, -by, z), rr = r * PS(z); ctx.strokeStyle = 'rgba(230,246,255,.8)'; ctx.beginPath(); ctx.arc(q[0], q[1], rr, 0, TAU); ctx.stroke(); } } } }

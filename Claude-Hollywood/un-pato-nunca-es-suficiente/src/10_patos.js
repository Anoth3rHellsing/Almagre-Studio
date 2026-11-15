/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · LOS DOS PATOS FUERA DE LA PELEA (agente A)
   · copiaCV: LA COPIA EN ALMAGRE. Es copiaDueloTN (la cartulina plastificada con su sello, la barra del escáner que le imprime la postura) y
     además: las posturas impresas nuevas, el boli pegado con celo, el clavel, la apoyada, el confeti que le resbala y el empujón con la esquina.
   · ramiroCV: Ramiro con su gabardina y su fedora fuera de la pelea: con el farol, con el sombrero en el ala, sentado, mojado o en postura.
   · disfrazCV, fedoraCartonCV y fedoraCartonPantCV: cualquier vecino disfrazado de Ramiro (fedora de cartón de caja, pico de cartulina con su
     goma, bolsa de papel de gabardina) y la fedora de cartón suelta.
   · visionCV (pantalla): lo que ve la Copia: sus letreros, sus cajas y su contador. cajaVisionCV: la caja de un personaje, lista para visionCV.
   · farolCV: el farol de latón de mano con Piloto dentro.
   · espejoCV: la coreografía del número del espejo. recuerdoCV (pantalla): las tres viñetas grises («PRIMERO: ORIGINAL»).
   LAS POSTURAS NUEVAS SE AÑADEN AL CATÁLOGO DE CUAC-FU (KFPOSE: alaArriba, salto, asoma, reverencia, farol, saludo…): así valen igual para Ramiro
   (ramDueloTN, ramiroCV) y para lo impreso (copiaDueloTN, copiaCV). Lo que kfBuild y peleaTonerTN no sabían dibujar (la fedora en el ala, el pato
   impreso en el aire) lo aprenden aquí, envueltos SOLO para las posturas de este módulo: todo lo demás pasa tal cual a los de antes.
   Todo es función de t. Lo que se pinta una vez vive en PAT_CV. En el mundo, y es la altura en cm (hacia arriba).
   ===================================================================== */
const PAT_CV = { toner: new Map(), junt: new Map(), fed: new Map(), pico: new Map(), cab: new WeakMap(),
  /* la Copia lleva su boli pegado con celo (PRODUCCION.md, «El vestuario»): con o.boli: false es la de las películas anteriores, píxel a píxel */
  boli: true, WC: 54.6, HC: 57.2, VERDE: '190,255,214',
  CONF: ['232,70,84', '250,196,60', '64,150,230', '84,190,110', '240,130,190', '246,140,50', '252,250,244'],
  FPAL: { K: PXK, C: [206, 164, 110], c: [174, 132, 86], d: [134, 98, 62], A: [234, 212, 166], L: [248, 240, 196], l: [255, 253, 232], k: [58, 44, 42], r: [204, 66, 54], Y: [250, 214, 70], y: [214, 158, 38], O: [242, 150, 50] },
  /* cómo le queda la fedora de cartón a cada uno: [talla, torcida (rad), hunde (filas de más), desvío (celdas)] */
  TALLA: { fermin: [1.3, .1, 0, 0], prospero: [.62, -.06, 0, 0], pipa: [1.38, .05, 8, 0], tito: [1, .2, 0, 1], bruno: [.92, -.2, 0, -1], anselmo: [1.12, 0, 0, 0], carmen: [.8, .14, -1, 0], mateo: [1.06, -.12, 0, 0],
    ines: [.78, .24, 0, 1], lucia: [1.24, -.05, 0, 0], ivan: [.68, .16, 0, 0], nora: [1, -.22, 0, -1], severino: [.74, .3, 0, 1], tetera: [.96, -.08, 0, 0] },
  /* dónde tiene la boca cada uno, en su cuadro: [centro (columna), primera fila del pico] */
  CARA: { fermin: [12, 12], prospero: [13, 47], pipa: [13, 17], tito: [12, 18], bruno: [13, 13], anselmo: [10, 7], carmen: [10, 8], mateo: [10, 9], ines: [10, 9], lucia: [10, 7], ivan: [10, 10], nora: [10, 6], severino: [15, 20], tetera: [9.5, 13] } };

/* =========================== LAS POSTURAS NUEVAS =========================== */
/* (el formato de KFPOSE: head [dx, dy] · wn el ala de delante [ángulo, largo] · legs). Y tres cosas que kfBuild no sabía y aprende aquí:
   sombCV = [columna, fila] de LA FEDORA QUE LLEVA EN EL ALA (en el cuadro de pie va en [3, 2]); pinzaCV: la punta del ala que la sujeta;
   limpiaCV: al adelantar la cabeza se quedaba atrás la punta del ala del sombrero (se ve en 'bow'): aquí se borra;
   aireCV: en la cartulina, el pato impreso va esas filas más arriba, con su sombra en el suelo (está en el aire) */
Object.assign(KFPOSE, {
  alaArriba: { legs: 'wide', wn: [-1.22, 9.5] },                      // el ala levantada para pegar (con el coseno por encima de .3: si no, kfBuild la esconde detrás de la cabeza)
  salto: { legs: 'tuck', wn: [-2.55, 9], aireCV: 2 },                 // en el aire: las patas recogidas y el ala abierta hacia atrás
  asoma: { legs: 'stand', head: [3, 1], wn: [2.9, 7], limpiaCV: 1 },  // el cuello estirado hacia delante y el ala atrás, de contrapeso
  reverencia: { legs: 'stand', head: [2, 3], wn: [.7, 6], limpiaCV: 1 },
  farol: { legs: 'stand', wn: [-.75, 7] }, farol1: { legs: 'step', wn: [-.75, 7] },   // el ala adelantada, de la que cuelga el farol
  saludo: { legs: 'stand', sombCV: [4, 12], pinzaCV: 1 }, saludo1: { legs: 'step', sombCV: [4, 12], pinzaCV: 1 }, saludoSit: { legs: 'none', sombCV: [4, 12], pinzaCV: 1 },   // sin sombrero, con la fedora contra el pecho
  quita1: { legs: 'stand', wn: [-1.25, 8], sombCV: [4, 0] }, quita2: { legs: 'stand', wn: [-.55, 7], sombCV: [8, 6] },   // quitándoselo (solo Ramiro: en la cartulina no caben)
});
/* la fedora de Ramiro (14 × 5 celdas), estampada en una rejilla con su esquina de arriba en (X0, Y0) */
function patSombCV(G, X0, Y0) { const pon = (y, x, s) => { for (let i = 0; i < s.length; i++) if (G[y] && G[y][x + i] !== undefined) G[y][x + i] = s[i]; };
  pon(Y0, X0 + 4, 'KKKKKK'); pon(Y0 + 1, X0 + 3, 'KFFFFFFK'); pon(Y0 + 2, X0 + 3, 'KffffffK'); pon(Y0 + 3, X0, 'KKFFFFFFFFFFKK'); pon(Y0 + 4, X0 + 1, 'KKKKKKKKKKKK'); }
/* kfBuild aprende esas posturas (las demás pasan tal cual al de «Cuac-fu»): así las dibujan igual ramiroKF (Ramiro) y peleaRejillaTN (lo impreso) */
const patKfBaseCV = kfBuild;
kfBuild = function (o = {}) { const P = KFPOSE[o.p || 'stand']; if (!P || !(P.sombCV || P.limpiaCV)) return patKfBaseCV(o);
  const b = patKfBaseCV(P.sombCV ? { ...o, nohat: true, fedora: false } : o), G = b.g, PAD = KFS.PAD;
  if (P.limpiaCV) for (let y = 0; y <= 7 && y < G.length; y++) for (let x = 0; x < PAD + 5; x++) G[y][x] = '.';
  if (P.sombCV) { const X0 = PAD + P.sombCV[0], Y0 = P.sombCV[1], pon = (x, y, c) => { if (G[y] && G[y][x] !== undefined) G[y][x] = c; }; patSombCV(G, X0, Y0);
    if (P.pinzaCV) { pon(X0 + 11, Y0, 'K'); pon(X0 + 12, Y0, 'K'); pon(X0 + 11, Y0 + 1, 'S'); pon(X0 + 12, Y0 + 1, 'S'); pon(X0 + 13, Y0 + 1, 'K'); pon(X0 + 11, Y0 + 2, 'S'); pon(X0 + 12, Y0 + 2, 's'); pon(X0 + 13, Y0 + 2, 'K'); } }
  return b; };
/* una de esas posturas tal como queda impresa en la cartulina: la misma cuenta que peleaTonerTN (gris, contraste duro, rayas de tóner, las alas
   en tóner denso) y además: LA FEDORA QUE LLEVA EN EL ALA va también en `.lim` (con su cerco de papel: copiaDueloTN la repasa por encima del
   sello), y el pato que salta se imprime en el aire, con su sombra debajo. En caché */
function patTonerCV(f) { const key = JSON.stringify(f); let m = PAT_CV.toner.get(key); if (m) return m; if (PAT_CV.toner.size > 60) PAT_CV.toner.clear();
  const P = KFPOSE[f.p], w = PELEA_TN.NC, h = PELEA_TN.NF, pal = ELENCO.ramiroKF.pal, conS = !!P.sombCV; let G = peleaRejillaTN(f);
  if (P.aireCV) { let n = P.aireCV; while (n > 0 && G[0].every(c => c === '.') && G[1].every(c => c === '.')) { G.shift(); G.push(Array(w).fill('.')); n--; } if (n < P.aireCV) { let l = w, r = 0; for (const row of G) for (let x = 0; x < w; x++) if (row[x] !== '.') { l = Math.min(l, x); r = Math.max(r, x); } for (let x = l + 3; x <= r - 3; x++) G[h - 1][x] = '_'; } }
  m = mk(w, h); const g = m.getContext('2d'), im = g.createImageData(w, h), d = im.data, L = mk(w, h), gl = L.getContext('2d'), il = gl.createImageData(w, h), dl = il.data;
  const mueve = (x, y) => { const c = G[y] && G[y][x]; return c === 'S' || c === 's' || (c === 'Y' && y >= 12 && y <= 18) || (conS && (c === 'F' || c === 'f')); }, cerca = (x, y) => mueve(x + 1, y) || mueve(x - 1, y) || mueve(x, y + 1) || mueve(x, y - 1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = G[y][x], q = (y * w + x) * 4; if (ch === '_') { d[q] = d[q + 1] = d[q + 2] = 150; d[q + 3] = 255; continue; } const col = pal[ch]; if (!col) continue;
    let li = ch === 'S' ? 66 : ch === 's' ? 44 : ch === 'Y' && y >= 12 && y <= 18 ? 84 : col[0] * .3 + col[1] * .59 + col[2] * .11; li = li < 90 ? li * .7 : Math.min(235, 60 + li * .85);
    if (y % 4 === 2) li *= .82; if ((x * 7 + y * 3) % 11 === 0) li = Math.min(250, li + 30); const v = li <= 70 ? li * .9 : 63 + (li - 70) * .62; d[q] = d[q + 1] = d[q + 2] = v; d[q + 3] = 255;
    if (mueve(x, y) || (ch === 'K' && cerca(x, y))) { dl[q] = dl[q + 1] = v; dl[q + 2] = Math.min(255, v + 8); dl[q + 3] = 255; } }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (y * w + x) * 4; if (dl[q + 3]) continue; let toca = false; for (let j = -1; j <= 1 && !toca; j++) for (let i = -1; i <= 1; i++) { const c = G[y + j] && G[y + j][x + i]; if (mueve(x + i, y + j) || (c === 'K' && cerca(x + i, y + j) && !(i && j))) { toca = true; break; } }
    if (toca) { dl[q] = 238; dl[q + 1] = 241; dl[q + 2] = 244; dl[q + 3] = 190; } }
  g.putImageData(im, 0, 0); gl.putImageData(il, 0, 0); m.foot = ELENCO.ramiro.foot; m.lim = L; PAT_CV.toner.set(key, m); return m; }
const patTonerBaseCV = peleaTonerTN;
peleaTonerTN = function (f) { const P = f && KFPOSE[f.p]; return P && (P.sombCV || P.aireCV) ? patTonerCV(f) : patTonerBaseCV(f); };
/* de los nombres del contrato a lo que entiende copiaDueloTN: nada o 'stand' → de pie; 'sinSombrero' → de pie y sin él; lo demás, un nombre de KFPOSE */
function patPoseCV(p) { if (p == null || p === 'stand') return null; if (p === 'sinSombrero') return { p: 'stand', hat: 0 }; if (typeof p === 'string' && KFPOSE[p] && KFPOSE[p].sombCV) return { p, hat: 0 }; return p; }
/* dónde caen las piezas de una postura (kfJoints), en caché */
function patJuntasCV(o) { const key = JSON.stringify(o); let J = PAT_CV.junt.get(key); if (!J) { if (PAT_CV.junt.size > 80) PAT_CV.junt.clear(); J = kfJoints(o); PAT_CV.junt.set(key, J); } return J; }

/* =========================== LA COPIA EN ALMAGRE =========================== */
/* EL EMPUJÓN con la esquina de abajo, u = 0…1: se echa atrás sobre la esquina de detrás (0–.3), sale resbalando (.3–.5), DA EL «TAC» EN .5 y vuelve a
   su sitio (.6–1). alc = cuántos cm avanza. Devuelve rb (lo que se inclina hacia atrás, rad), ax (cm hacia delante) y vel (0…1) */
function patEmpujeCV(u, alc = 12) { let rb = 0, ax = 0, vel = 0;
  if (u < .3) { const e = sm(u / .3); rb = .075 * e; ax = -2.5 * e; } else if (u < .5) { const e = (u - .3) / .2; rb = .075 * (1 - e * e); ax = lerp(-2.5, alc, e * e); vel = Math.sin(e * PI * .5); }
  else if (u < .6) { const e = (u - .5) / .1; ax = alc - 1.6 * Math.sin(e * PI); vel = 1 - e; } else { const e = sm((u - .6) / .4); rb = .03 * Math.sin(e * PI); ax = alc * (1 - e); }
  return { rb, ax, vel }; }
/* un trozo de celo (en el contexto g, px): una tira amarillenta medio transparente con su brillo */
function patCeloCV(g, x, y, w, h, rot = 0, a = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = `rgba(226,214,160,${.66 * a})`; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = `rgba(255,255,244,${.5 * a})`; g.fillRect(-w / 2, -h / 2, w, h * .3);
  g.strokeStyle = `rgba(110,98,60,${.42 * a})`; g.lineWidth = Math.max(.6, h * .08); g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); }
/* EL BOLI pegado con celo, en la esquina de arriba de la izquierda de la funda (g: el de copiaFundaSV, con el origen en el centro del canto de
   abajo; ce = px por celda). celo: false → solo el boli (las tiras se pintan aparte, por encima del clavel) */
function patBoliCV(g, w, h, ce, a = 1, celo = true) { const x = -w / 2 + 1.2 * ce, y0 = -h + 1.25 * ce, y1 = -h + 8.7 * ce, an = Math.max(1.5, .86 * ce);
  g.save(); g.globalAlpha = a; g.translate(x, y0); g.rotate(.04); const L = y1 - y0;
  g.fillStyle = 'rgba(20,30,52,.28)'; g.fillRect(-an / 2 + an * .3, an * .2, an, L - an * .4);
  g.fillStyle = 'rgb(236,240,246)'; g.fillRect(-an / 2, 1.9 * ce, an, L - 2.9 * ce); g.fillStyle = 'rgb(44,74,176)'; g.fillRect(-an * .16, 1.9 * ce, an * .32, L - 3.1 * ce);
  g.fillStyle = 'rgb(206,170,84)'; g.beginPath(); g.moveTo(-an / 2, L - 1 * ce); g.lineTo(an / 2, L - 1 * ce); g.lineTo(0, L); g.closePath(); g.fill();
  g.fillStyle = 'rgb(36,62,160)'; g.fillRect(-an * .58, 0, an * 1.16, 2.1 * ce); g.fillRect(an * .5, .3 * ce, an * .34, 3.1 * ce); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-an * .4, .2 * ce, an * .26, 1.6 * ce);
  g.restore(); if (celo) { g.save(); g.globalAlpha = a; patCeloCV(g, x + .5 * ce, -h + 4.1 * ce, 3.5 * ce, 1.3 * ce, -.1); patCeloCV(g, x + .3 * ce, -h + 6.9 * ce, 3.3 * ce, 1.3 * ce, .08); g.restore(); } }
/* EL CLAVEL sujeto bajo el celo, junto al boli: el tallo va por dentro y la flor asoma por encima del canto. u = 0…1: cómo de puesto está */
function patClavelCV(g, w, h, ce, u = 1, a = 1) { const e = sm(clamp(u / .7)), hx = -w / 2 + 3.1 * ce - (1 - e) * 3 * ce, hy = -h - .5 * ce - (1 - e) * 5 * ce, R = 2.05 * ce;
  g.save(); g.globalAlpha = a * clamp(u * 5); g.translate(hx, hy); g.rotate(-.16 - (1 - e) * .5); g.lineCap = 'round';
  g.strokeStyle = 'rgb(38,96,50)'; g.lineWidth = Math.max(1.2, .62 * ce); g.beginPath(); g.moveTo(0, R * .6); g.lineTo(.3 * ce, 7.4 * ce); g.stroke(); g.strokeStyle = 'rgb(86,160,84)'; g.lineWidth = Math.max(1, .3 * ce); g.beginPath(); g.moveTo(-.06 * ce, R * .7); g.lineTo(.22 * ce, 7.2 * ce); g.stroke();
  g.fillStyle = 'rgb(58,128,62)'; g.beginPath(); g.moveTo(.1 * ce, 4.2 * ce); g.quadraticCurveTo(1.9 * ce, 3.3 * ce, 2.3 * ce, 2.1 * ce); g.quadraticCurveTo(1.2 * ce, 2.9 * ce, .1 * ce, 3.5 * ce); g.fill();
  g.beginPath(); g.moveTo(-R * .42, R * .5); g.lineTo(R * .42, R * .5); g.lineTo(R * .2, R * 1.3); g.lineTo(-R * .2, R * 1.3); g.closePath(); g.fill();
  g.fillStyle = 'rgb(120,14,34)'; g.beginPath(); g.arc(0, 0, R * 1.08, 0, TAU); g.fill();
  g.fillStyle = 'rgb(214,36,56)'; g.beginPath(); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + .3; g.moveTo(0, 0); g.arc(Math.cos(an) * R * .56, Math.sin(an) * R * .56, R * .5, 0, TAU); } g.fill();
  g.fillStyle = 'rgb(238,74,90)'; g.beginPath(); for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + 1; g.moveTo(0, 0); g.arc(Math.cos(an) * R * .26 - R * .08, Math.sin(an) * R * .26 - R * .1, R * .3, 0, TAU); } g.fill();
  if (ce >= 3) { g.strokeStyle = 'rgba(120,14,34,.7)'; g.lineWidth = Math.max(1, .16 * ce); g.beginPath(); g.arc(-R * .1, R * .06, R * .34, .4, 2.5); g.moveTo(R * .5, -R * .2); g.arc(R * .22, -R * .2, R * .28, 0, 1.8); g.stroke(); }
  g.restore(); }
/* EL CONFETI que le ha caído encima: redondeles de papel que resbalan por el plástico a tirones (no se pegan) y se caen por abajo. cf = 0…1 */
function patConfetiCV(g, t, w, h, ce, cf, a = 1) { const N = 18;
  for (let i = 0; i < N; i++) { const al = clamp(cf * (N + 1) - i); if (al <= 0) break; const h1 = hsh(i, 61.3), h2 = hsh(i, 27.7), h3 = hsh(i, 82.9), v = .035 + h2 * .055, tt = t * v + h3, tiron = Math.floor(tt * 5) / 5 + sm(clamp((tt * 5 % 1) * 2.4)) / 5, u = ((tiron % 1) + 1) % 1;
    const r = Math.max(1, (.36 + h1 * .26) * ce), bx = (h3 * 2 - 1) * (w / 2 - 1.6 * ce) + Math.sin(u * 7 + i) * .4 * ce, by = -h + .9 * ce + u * (h - 1.2 * ce), fin = clamp((1 - u) * 12) * clamp(u * 14), ap = .55 + .45 * Math.abs(Math.cos(u * 9 + i * 2.1));
    g.globalAlpha = a * al * fin; g.fillStyle = 'rgba(24,30,50,.3)'; g.beginPath(); g.ellipse(bx + r * .22, by + r * .28, r, r * ap, i, 0, TAU); g.fill(); g.fillStyle = `rgb(${PAT_CV.CONF[i % PAT_CV.CONF.length]})`; g.beginPath(); g.ellipse(bx, by, r, r * ap, i, 0, TAU); g.fill(); }
  g.globalAlpha = a; }
/* LA COPIA EN ALMAGRE en (x, z): SIEMPRE POR AQUÍ. Es copiaDueloTN tal cual (su sello, mirando a la izquierda por defecto: o.flip true) y además:
   o.pose / o.poseDe / o.scan: LA BARRA DEL ESCÁNER le imprime la postura (por encima de la barra ya está la nueva; hasta .86 baja y de .86 a 1 es
     el destello; sin o.scan, la nueva entera; con la misma antes y después, la barra pasa y no cambia nada). Posturas: nada o 'stand' (de pie),
     'guard', 'alaArriba' (el ala levantada para pegar), 'salto', 'asoma', 'reverencia', 'sinSombrero' (el pato impreso, sin él), 'saludo' (sin
     sombrero, con la fedora contra el pecho), y cualquier otra de KFPOSE ('chop', 'kick', 'crane'…) u opciones de ramiroKF
   o.boli (true: el boli pegado con celo, arriba a la izquierda; false: la de las películas anteriores) · o.clavel (0…1: el clavel sujeto bajo ese
     celo: la flor asoma por encima del canto; de 0 a 1 se lo ponen) · o.confeti (0…1: confeti que le resbala por el plástico)
   o.apoyada (0…1: inclinada hacia atrás, rígida, contra un respaldo: gira sobre la esquina de abajo de detrás; o.apoyadaAng: cuánto, .26 rad;
     devuelve en .apoyo dónde toca su esquina de arriba: [x, altura]) · o.empuja (0…1: un empujón corto con la esquina de abajo de delante: se echa
     atrás, sale, da el «tac» en .5 y vuelve; o.alcance: cm que avanza, 12; devuelve en .pico lo avanzado y en .punta [x, altura] de esa esquina)
   o.esquina (0…1: la esquina de arriba de la derecha, levantada), o.gotas, o.anda / o.fase (los «tac»), o.rot, o.dx, o.dz, o.y, o.a, o.peonza
     (vueltas) y todo lo demás de copiaDueloTN (o.f, o.brillo, o.sello, o.k, o.zs, o.shadow, o.encima, o.golpe, o.vibra, o.frota…)
   Devuelve lo de copiaDueloTN ({ x, y, w, h, cx, cy, cell, pico, punta }) más .apoyo y .clavel ([x, altura] de la flor, para la mano que la pone). */
function copiaCV(put_, t, x, z, o = {}) { const flip = o.flip ?? true, dir = flip ? -1 : 1, y = o.y ?? 0, WC = PAT_CV.WC, HC = PAT_CV.HC; z += o.dz ?? 0;
  const em = o.empuja == null ? null : patEmpujeCV(clamp(o.empuja), o.alcance ?? 12), rb = sm(clamp(o.apoyada ?? 0)) * (o.apoyadaAng ?? .26) + (em ? em.rb : 0), rot = (o.rot ?? 0) - dir * rb, dx = (o.dx ?? 0) + (em ? dir * em.ax : 0);
  const cl = clamp(o.clavel ?? 0), cf = clamp(o.confeti ?? 0), boli = o.boli ?? PAT_CV.boli, pz = o.peonza ?? 0, cz = Math.cos(TAU * pz), A = o.a ?? 1, libre = o.golpe == null && !o.vibra && !o.frota && !((o.tumba ?? 0) > 0);
  const oo = { ...o, flip, pose: patPoseCV(o.pose), poseDe: patPoseCV(o.poseDe), rot: rot || undefined, dx: dx || undefined };
  if (boli || cf > 0 || cl > 0) oo.encima = (g, w, h, ce) => { if (cf > 0) patConfetiCV(g, t, w, h, ce, cf, A); if (cz >= 0) { if (boli) patBoliCV(g, w, h, ce, A, !(cl > 0 && libre)); if (cl > 0 && !libre) patClavelCV(g, w, h, ce, cl, A); } g.globalAlpha = A; if (o.encima) o.encima(g, w, h, ce); };
  const R = copiaDueloTN(put_, t, x, z, oo) || {};
  /* lo que asoma por fuera de la funda (el clavel; el confeti posado en el canto de arriba): después, con el mismo balanceo y la misma inclinación */
  if ((cl > 0 || cf > .3) && libre && z - CAM.z >= 15) put_((o.zs ?? z - .3) - .02, () => { const B = copiaCajaSV(), ce = pxCell('ramiro', z, o.k ?? 1), w = B.wc * ce, h = B.hc * ce, [fx, fy] = pxFoot(x + dx, y, z), g = ctx;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(Math.round(fx), Math.round(fy));
    { const anda = clamp(o.anda ?? 0); if (anda > 0) { const fase = o.fase ?? t / COPIA_SV.TAC, n = Math.floor(fase), u = fase - n, s = (((n % 2) + 2) % 2) ? -1 : 1, ang = s * .15 * anda * (1 - (2 * u - 1) * (2 * u - 1)); g.translate(s * w / 2, 0); g.rotate(ang); g.translate(-s * w / 2, 0); } }
    { const s = rot >= 0 ? 1 : -1, piv = rot || pz ? s * w / 2 : 0; g.translate(piv, 0); if (rot) g.rotate(rot); if (pz) g.scale(Math.sign(cz || 1) * Math.max(.07, Math.abs(cz)), 1); g.translate(-piv, 0); }
    if (cf > .3) for (let i = 0; i < 4; i++) { const al = clamp((cf - .3) * 6 - i * .7); if (al <= 0) break; const r = Math.max(1, (.4 + hsh(i, 5.5) * .2) * ce), bx = (hsh(i, 9.1) * 2 - 1) * (w / 2 - 3 * ce) + (i === 0 ? w * .2 : 0); g.globalAlpha = A * al; g.fillStyle = `rgb(${PAT_CV.CONF[(i * 2 + 1) % PAT_CV.CONF.length]})`; g.beginPath(); g.ellipse(bx, -h - r * .35, r, r * .5, (hsh(i, 3) - .5) * .5, 0, TAU); g.fill(); }
    if (cl > 0) { patClavelCV(g, w, h, ce, cl, A); if (boli && cz >= 0) { g.globalAlpha = A; const xb = -w / 2 + 1.2 * ce; patCeloCV(g, xb + .9 * ce, -h + 4.1 * ce, 4.4 * ce, 1.3 * ce, -.1); patCeloCV(g, xb + .7 * ce, -h + 6.9 * ce, 4.2 * ce, 1.3 * ce, .08); } }
    g.restore(); T0(); });
  return { ...R, pico: em ? em.ax : R.pico, punta: em ? [x + dx + dir * WC / 2, y + WC * Math.sin(em.rb)] : R.punta, apoyo: [x + dx - dir * (WC / 2 + HC * Math.sin(rb)), y + HC * Math.cos(rb)], clavel: [x + dx - WC / 2 + 8, y + HC + 1.5] }; }

/* =========================== RAMIRO, FUERA DE LA PELEA =========================== */
/* RAMIRO con su gabardina y su fedora en (x, z). Sin nada es vecTP(put_, t, 'ramiro', ramTP(t, o.f), x, z): el de siempre.
   o.f (la cara: las opciones de ramTP: angry, shades, blink, quack, wide…), o.flip (mira a la izquierda), o.y, o.dx, o.dz, o.a, o.zs, o.shadow, o.after
   o.anda (anda: un paso cada 0,2 s; o.fase = pasos dados, con decimales, si la escena los cuenta)
   o.sombrero: 'puesto' (por defecto) | 'ala' (se lo ha quitado y lo lleva contra el pecho: saludando; o.quita 0…1 = el gesto de quitárselo: lo
     levanta, lo baja por delante y lo deja en el pecho; al revés, se lo pone) | 'no' (sin él)
   o.farol (lleva el farol de Piloto colgando del ala de delante; con una postura o con el sombrero en el ala lo lleva en la otra, a la espalda:
     o.farolLado 'delante' | 'detras' lo fuerza); o.piloto = las opciones de farolCV (ojos, happy, blink, calor, luz, k)
   o.pose: una postura de cuac-fu (un nombre de KFPOSE: 'guard', 'chop', 'alaArriba', 'salto', 'asoma', 'reverencia', 'saludo'…; 'sinSombrero'):
     delega en ramDueloTN (con los ojos normales: o.eye 'f' para el ceño) · o.sx, o.sy, o.rot, o.cansado, o.wet: los de ramDueloTN
   o.sentado (0…1: sentado en un banco: de .5 en adelante recoge las patas; la altura del asiento, en o.y)
   o.mojado (0…1: calado: delega en ramiroMojadoTN; o.sacude 0…1: se sacude)
   Registra posMark('ramiro'). Devuelve { p (la postura que ha usado, o null), farol: [x, altura, z] del centro de su ventanita (o null) }. */
function ramiroCV(put_, t, x, z, o = {}) { x += o.dx ?? 0; z += o.dz ?? 0; const y = o.y ?? 0, somb = o.sombrero ?? 'puesto', mo = clamp(o.mojado ?? 0), se = clamp(o.sentado ?? 0), q = clamp(o.quita ?? 1), fo = o.f || {}, dir = o.flip ? -1 : 1;
  const paso = o.anda ? ((Math.floor(o.fase ?? t / .2) % 2) + 2) % 2 === 1 : false; let pose = o.pose == null || o.pose === 'stand' ? null : o.pose;
  const conKF = pose != null || somb === 'ala' || se >= .5 || !!o.farol || o.sx != null || o.sy != null || !!o.rot || !!o.wet || !!o.cansado;
  if (mo > 0 && !conKF) { if (typeof ramiroMojadoTN === 'function') { ramiroMojadoTN(put_, t, x, z, { f: { ...(paso ? { step: true } : {}), ...(somb === 'no' ? { nohat: true } : {}), ...fo }, flip: o.flip, y, a: o.a, zs: o.zs, gotas: mo, sacude: o.sacude, after: o.after }); return { p: null, farol: null }; } }
  if (!conKF) { vecTP(put_, t, 'ramiro', ramTP(t, { ...(somb === 'no' ? { nohat: true } : {}), ...(paso ? { step: true } : {}), ...fo }), x, z, { flip: o.flip, y, a: o.a, zs: o.zs, shadow: o.shadow, after: o.after }); return { p: null, farol: null }; }
  const eye = o.eye ?? (fo.shades ? 'x' : fo.angry ? 'f' : fo.wide ? 'w' : (fo.blink ?? blinkAt(t, 1)) ? 's' : 'o'), s1 = paso ? '1' : ''; let hat = somb === 'puesto' ? 1 : 0, lado = null;
  if (pose === 'sinSombrero') { pose = 'stand'; hat = 0; }
  if (pose == null) { if (somb === 'ala') { if (se >= .5) pose = 'saludoSit'; else if (q < .2) { pose = paso ? 'walk1' : 'stand'; hat = 1; } else if (q < .5) pose = 'quita1'; else if (q < .8) pose = 'quita2'; else pose = 'saludo' + s1; }
    else if (se >= .5) pose = 'sit'; else if (o.farol && o.farolLado !== 'detras') { pose = 'farol' + s1; lado = 'delante'; } else pose = paso ? 'walk1' : 'stand'; }
  if (o.farol && !lado) lado = o.farolLado === 'delante' && /^farol/.test(pose) ? 'delante' : 'detras';
  /* el farol: cuelga de la punta del ala (delante) o lo lleva en la otra, a la espalda, y se mece */
  let F = null; if (o.farol) { const bal = .06 * Math.sin(t * 2.7 + x * .01) + (o.anda ? .13 * Math.sin((o.fase ?? t / .2) * PI) : 0), K = (o.piloto && o.piloto.k) ?? 1;
    if (lado === 'delante') { const J = patJuntasCV({ p: pose, coat: 1, hat }).tipN; F = { x: x + dir * ((J[0] - KFS.FOOT) * J[3] + 1.5), y: y + (J[2] - J[1] - .5) * J[3] - 1, rot: bal * dir }; } else F = { x: x - dir * 22 * (o.sx ?? 1), y: y + 31, rot: -bal * dir };
    F.c = [F.x, F.y - 17.2 * K, z]; }
  const sq = se >= .5 && se < 1 ? Math.sin(PI * (se - .5) / .5) : 0, pinta = () => farolCV(F.x, F.y, z, { t, cuelga: true, rot: F.rot, ...(o.piloto || {}) });
  if (F && lado === 'detras') put_((o.zs ?? z - .3) + .02, pinta);
  ramDueloTN(put_, t, x, y, z, { p: pose, eye, hat, beak: fo.quack ?? hablaTP('ramiro', t), wet: o.wet, cansado: o.cansado, flip: o.flip, sx: o.sx, sy: (o.sy ?? 1) * (1 - .08 * sq), rot: o.rot, a: o.a, zs: o.zs, shadow: o.shadow, after: () => { if (F && lado === 'delante') pinta(); if (o.after) o.after(); } });
  return { p: pose, farol: F ? F.c : null }; }

/* =========================== LOS DISFRACES DE RAMIRO =========================== */
/* una rejilla de caracteres → lienzo, con la paleta del disfraz */
function patLienzoCV(g) { const h = g.length, w = g[0].length, c = mk(w, h), x = c.getContext('2d'), im = x.createImageData(w, h), pal = PAT_CV.FPAL;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const col = pal[g[j][i]]; if (!col) continue; const q = (j * w + i) * 4; im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = 255; }
  x.putImageData(im, 0, 0); return c; }
/* LA FEDORA DE CARTÓN, en pixel art, de wc celdas de ala a ala: la copa (un bloque con la luz arriba y su pellizco), la cinta pintada a
   rotulador, el ala con el canto ondulado del cartón y, por detrás, la solapa de la caja doblada hacia arriba; un trozo de celo entre la copa y el
   ala y, si cabe, la flecha roja de «este lado arriba». sem = la variante (hacia qué lado mira, si lleva flecha). Una vez por tamaño, en caché.
   El lienzo lleva dos celdas de margen a cada lado y una arriba y otra abajo (el contorno) */
function patFedoraCV(wc, sem = 0) { wc = Math.max(7, Math.round(wc)); const key = wc + '|' + sem; let c = PAT_CV.fed.get(key); if (c) return c;
  const bt = wc >= 13 ? 2 : 1, cb = Math.max(4, Math.round(wc * .55)), ch = Math.max(3, Math.round(wc * .34)), Wg = wc + 4, Hg = ch + bt + 2, g = gridBlank(Wg, Hg), set = (x, y, q) => { if (g[y] && g[y][x] !== undefined) g[y][x] = q; };
  const x0 = 2, c0 = x0 + Math.round((wc - cb) / 2), yc = 1, yb = yc + ch, izq = hsh(sem * 7.3 + 3, 4.1) < .5, at = izq ? x0 : x0 + wc - 1 /* el extremo de atrás del ala */, del = izq ? c0 + cb - 1 : c0;
  for (let j = 0; j < ch - 1; j++) { const ins = j === 0 && cb >= 5 ? 1 : 0; for (let i = ins; i < cb - ins; i++) set(c0 + i, yc + j, j === 0 ? 'A' : (izq ? i >= cb - 2 : i < 2) ? 'c' : 'C'); }
  if (cb >= 6) { const m = c0 + Math.floor(cb / 2); set(m, yc, 'd'); if (ch >= 5) set(m, yc + 1, 'c'); }
  if (ch >= 5 && cb >= 7 && sem % 3 !== 2) { const m = c0 + (izq ? 2 : cb - 3); set(m, yc + 1, 'r'); set(m - 1, yc + 2, 'r'); set(m, yc + 2, 'r'); set(m + 1, yc + 2, 'r'); }
  for (let i = 0; i < cb; i++) set(c0 + i, yb - 1, (i + sem) % 6 === 5 ? 'C' : 'k');
  for (let i = 0; i < wc; i++) { set(x0 + i, yb, bt === 1 && i % 2 ? 'c' : 'C'); if (bt > 1) set(x0 + i, yb + 1, i % 2 ? 'd' : 'c'); }
  /* la solapa de la caja: el extremo de atrás del ala, doblado hacia arriba */
  set(at, yb - 1, 'A'); if (wc >= 10) set(at, yb - 2, 'A'); set(at + (izq ? 1 : -1), yb, 'd');
  /* el celo: de la copa al ala, por delante */
  { const lx = del + (izq ? 0 : -1); set(lx, yb - 2, 'l'); set(lx + 1, yb - 2, 'l'); set(lx, yb - 1, 'L'); set(lx + 1, yb - 1, 'L'); if (bt > 1) { set(lx, yb, 'L'); set(lx + 1, yb, 'L'); } }
  c = patLienzoCV(gridOutline(g)); c.wc = wc; PAT_CV.fed.set(key, c); return c; }
/* una fedora de cartón en pantalla: el centro del canto de abajo en (px, py), cell px por celda, girada rot sobre ese punto */
function patFedoraPxCV(c, px, py, cell, rot = 0, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(px), Math.round(py)); if (rot) ctx.rotate(rot); ctx.scale(o.flip ? -1 : 1, o.boca ? -1 : 1);
  ctx.drawImage(c, -c.width / 2 * cell, o.boca ? 0 : -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* LA FEDORA DE CARTÓN SUELTA, en el mundo: el centro del canto de abajo en (x, altura y, z). Mide 36 cm de ala a ala × o.talla; o.rot, o.sem
   (la variante: 0…6), o.flip, o.boca (boca arriba), o.k (escala), o.cell (cm por píxel: 2,6, los de Ramiro), o.a, o.sombra (true: su sombra en el suelo) */
function fedoraCartonCV(x, y, z, o = {}) { if (z - CAM.z < 15) return; const cm = o.cell ?? 2.6, cell = Math.max(1, Math.round(cm * (o.k ?? 1) * PS(z) * U)), c = patFedoraCV(36 * (o.talla ?? 1) / cm, o.sem ?? 0), [fx, fy] = pxFoot(x, y, z);
  if (o.sombra) { const [sx, sy] = pxFoot(x, 0, z), w = (c.width - 4) * cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(46,30,40,${.3 * (o.a ?? 1)})`; ctx.fillRect(Math.round(sx - w / 2), Math.round(sy - cell * .5), w, cell * 2); ctx.restore(); T0(); }
  patFedoraPxCV(c, fx, fy + cell, cell, o.rot ?? 0, o); }
/* la misma, en pantalla (títulos, cartel): el centro del canto de abajo en (cx, cy) px y `ancho` px de ala a ala. o.rot, o.sem, o.talla (1: de
   cuántas celdas es el dibujo: 14 × talla), o.flip, o.boca, o.a */
function fedoraCartonPantCV(cx, cy, ancho, o = {}) { const c = patFedoraCV(14 * (o.talla ?? 1), o.sem ?? 0), cell = Math.max(1, Math.round(ancho / (c.width - 4))); patFedoraPxCV(c, cx, cy + cell, cell, o.rot ?? 0, o); }
/* EL PICO DE CARTULINA AMARILLA, de frente: bw × bh celdas, con sus dos agujeritos y el labio de abajo naranja. En caché */
function patPicoCV(bw, bh) { const key = bw + '|' + bh; let c = PAT_CV.pico.get(key); if (c) return c; const g = gridBlank(bw + 2, bh + 2);
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const ins = (j === 0 || j === bh - 1) && bw >= 4 ? 1 : 0; if (i < ins || i >= bw - ins) continue; g[j + 1][i + 1] = j === bh - 1 ? 'O' : j === 1 && bh >= 3 && (i === 1 || i === bw - 2) && bw >= 5 ? 'y' : 'Y'; }
  c = patLienzoCV(gridOutline(g)); PAT_CV.pico.set(key, c); return c; }
/* la cabeza de un sprite: por filas, de dónde a dónde va; su caja; y dónde empiezan las patas */
function patCabezaCV(id, f) { const c = elencoCanvas(id, f || {}); let K = PAT_CV.cab.get(c); if (K) return K; const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, fila = [];
  for (let j = 0; j < h; j++) { let l = -1, r = -1, tr = 0, antes = false; for (let i = 0; i < w; i++) { const hay = d[(j * w + i) * 4 + 3] > 10; if (hay) { if (l < 0) l = i; r = i; if (!antes) tr++; } antes = hay; } fila.push(l < 0 ? null : [l, r, tr]); }
  let top = fila.findIndex(q => q); if (top < 0) top = 0; let bot = h - 1; while (bot > top && !fila[bot]) bot--; let L = w, R = 0, an = 1; for (const q of fila) if (q) { L = Math.min(L, q[0]); R = Math.max(R, q[1]); an = Math.max(an, q[1] - q[0] + 1); }
  /* las patas: desde abajo, las filas partidas en dos o bastante más estrechas que el cuerpo (la mediana de los anchos) */
  const anchos = fila.filter(q => q).map(q => q[1] - q[0] + 1).sort((a, b) => a - b), med = anchos[anchos.length >> 1] || an; let patas = bot; while (patas > top + 2 && fila[patas] && (fila[patas][2] > 1 || fila[patas][1] - fila[patas][0] + 1 <= med * .7)) patas--;
  /* la cara, si no está en la tabla: los dos brillos de los ojos (una T con K al lado y debajo) de la fila más separada */
  let cara = null; { const g = c.grid, porFila = {}; if (g) for (let j = 0; j < h - 1; j++) for (let i = 1; i < w - 1; i++) if (g[j][i] === 'T' && (g[j][i - 1] === 'K' || g[j][i + 1] === 'K') && g[j + 1][i] === 'K') (porFila[j] = porFila[j] || []).push(i);
    let mejor = 0; for (const j in porFila) { const q = porFila[j], sep = q[q.length - 1] - q[0]; if (q.length >= 2 && sep >= 4 && sep > mejor) { mejor = sep; cara = [(q[0] + q[q.length - 1] + 1) / 2, +j + 2]; } } }
  K = { top, bot, l: L, r: R, an, fila, patas, cara }; PAT_CV.cab.set(c, K); return K; }
/* UN VECINO DISFRAZADO DE RAMIRO en (x, z): lo dibuja vecTP (misma firma: id, f = su cara, y las opciones de vecTP: o.y, o.flip, o.k, o.a,
   o.who, o.after…) y le pone encima:
   · LA FEDORA DE CARTÓN (marrón de caja, con su solapa y su celo), que a cada uno le queda distinta: o.talla (1 = 36 cm de ala a ala: la de
     Ramiro; a Pipa le queda enorme y a Don Próspero, diminuta, encima de la chistera), o.torcida (rad), o.hunde (filas que se le cala de más),
     o.desvio (celdas hacia un lado), o.sem (la variante del cartón). Sin darlas, las de la tabla de cada vecino (PAT_CV.TALLA) o unas al azar fijo
   · EL PICO DE CARTULINA amarilla con su goma (o.pico: false para quitarlo): se mueve cuando habla
   · con o.gabardina, UNA BOLSA DE PAPEL a modo de gabardina, con el cinturón pintado
   o.fuera (0…1): SE LO QUITA («fuera caretas»): la fedora sube, baja por un lado y se queda en la mano (o.lado: −1 izquierda, 1 derecha), con
     el pico colgando de su goma (o.lado: por defecto, todos del mismo lado: 1, o −1 con flip). Funciona con cualquier id del elenco (usa la caja de su cuadro). */
function disfrazCV(put_, t, id, f, x, z, o = {}) { const base = ELENCO[id] ? id : 'teo', ff = f || {}, nid = id.length * 3 + id.charCodeAt(0) + id.charCodeAt(id.length - 1);
  vecTP(put_, t, id, ff, x, z, { ...o, after: () => { if (z - CAM.z >= 15) { const E = ELENCO[base], c = elencoCanvas(base, ff), K = patCabezaCV(base, ff), T = PAT_CV.TALLA[id] || [.84 + hsh(nid, 1.7) * .5, (hsh(nid, 2.9) - .5) * .44, 0, 0];
      const y = (o.y ?? 0) + (typeof esFantTP === 'function' && esFantTP(id) ? 14 + Math.sin(t * 2.4 + x) * 5 : 0), cell = pxCell(base, z, o.k), [fx, fy] = pxFoot(x, y, z), sg = o.flip ? -1 : 1, cx = (c.foot ?? c.width / 2) + .5, X0 = Math.round(fx - cx * cell * sg), Y0 = Math.round(fy - c.height * cell), X = b => X0 + sg * b * cell, Y = r => Y0 + r * cell;
      const fu = clamp(o.fuera ?? 0), talla = o.talla ?? T[0], tor = (o.torcida ?? T[1]) * sg, sem = o.sem ?? nid % 7, lado = o.lado ?? sg, A = o.a ?? 1, habla = hablaTP(o.who ?? id, t);
      const Hc = patFedoraCV(36 * talla / E.cell, sem), cw = Hc.wc * .58; let yk = K.top; while (yk < K.top + 5 && yk < K.patas && K.fila[yk] && K.fila[yk][1] - K.fila[yk][0] + 1 < Math.max(3, cw * .7)) yk++; if (!K.fila[yk]) yk = K.top;
      const hx = (K.fila[yk][0] + K.fila[yk][1] + 1) / 2 + (o.desvio ?? T[3] ?? 0), fa = yk + 1 + (o.hunde ?? T[2] ?? 0), hH = (Hc.height - 2) * cell, medio = X((K.l + K.r + 1) / 2);
      /* por dónde va la fedora: puesta → arriba → en la mano */
      const p0 = [X(hx), Y(fa)], p1 = [p0[0] + lado * 1.5 * cell, p0[1] - hH - 3 * cell], p2 = [medio + lado * ((K.r - K.l + 1) / 2 * cell + (Hc.width - 4) * cell * .3), Y(K.patas - Math.min(K.patas - K.top, 18) * .42)]; let hp, hr;
      const mece = Math.sin(t * 2.1 + nid) * .022 * (talla > 1.15 ? 2 : 1);
      if (fu <= 0) { hp = p0; hr = tor + mece; } else if (fu < .4) { const e = 1 - (1 - fu / .4) * (1 - fu / .4); hp = [lerp(p0[0], p1[0], e), lerp(p0[1], p1[1], e)]; hr = tor + lado * .3 * e; }
      else { const e = sm((fu - .4) / .6); hp = [lerp(p1[0], p2[0], e), lerp(p1[1], p2[1], e) - Math.sin(e * PI) * 1.5 * cell]; hr = lerp(tor + lado * .3, lado * .5, e) + (fu >= 1 ? Math.sin(t * 1.7 + nid) * .04 : 0); }
      /* la bolsa de papel */
      const Cf = PAT_CV.CARA[id] || K.cara || [(K.l + K.r + 1) / 2, Math.round(K.top + (K.patas - K.top) * .5)], bw = clamp(Math.round(17 / E.cell), 4, 8), bh = Math.max(3, Math.round(10.5 / E.cell)), bc = Math.round(Cf[0] - bw / 2), br = Cf[1] + (habla ? 1 : 0);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A;
      if (o.gabardina) { const r1 = K.patas, r0 = Math.max(Math.min(Cf[1] + bh + 1, r1 - 2), r1 - Math.max(3, Math.round(24 / E.cell)) + 1), q = K.fila[Math.max(K.top, r1 - 1)] || [K.l, K.r], l = q[0] - 1, rr = q[1] + 2, rc = Math.round((r0 + r1) / 2), rect = (b0, b1, r, col) => { ctx.fillStyle = col; const a = X(b0), b = X(b1); ctx.fillRect(Math.min(a, b), Y(r), Math.abs(b - a), cell); };
        for (let r = r0 - 1; r <= r1; r++) { if (r === r0 - 1) { for (let i = l; i < rr; i += 2) { rect(i, i + 1, r - 1, 'rgb(30,24,28)'); rect(i, i + 1, r, 'rgb(206,166,112)'); } continue; }
          rect(l - 1, rr + 1, r, 'rgb(30,24,28)'); rect(l, rr, r, r === rc ? 'rgb(58,44,42)' : 'rgb(196,156,104)'); if (r !== rc) { rect(l, l + 1, r, 'rgb(162,124,82)'); rect(rr - 1, rr, r, 'rgb(162,124,82)'); if ((r - r0) % 3 === 1) rect(l + 2, l + 4, r, 'rgb(176,138,90)'); } else rect(Cf[0] - 1, Cf[0] + 1, r, 'rgb(232,206,120)'); }
        rect(l, rr, r1 + 1, 'rgb(30,24,28)'); if (rc - r0 >= 2) rect(Cf[0] - .5, Cf[0] + .5, rc - 2, 'rgb(58,44,42)'); if (r1 - rc >= 2) rect(Cf[0] - .5, Cf[0] + .5, rc + 2, 'rgb(58,44,42)'); }
      /* el pico: en la cara, con su goma… o colgando de la fedora que lleva en la mano */
      if (o.pico !== false) { const Pc = patPicoCV(bw, bh), pw = Pc.width * cell, ph = Pc.height * cell, enCara = [Math.min(X(bc - 1), X(bc + bw + 1)), Y(br - 1)]; ctx.imageSmoothingEnabled = false;
        if (fu < .22) { const gr = Math.max(1, Math.round(cell * .4)), q = K.fila[Math.min(K.bot, br + 1)] || [K.l, K.r], yy = Y(br + 1) + Math.round((cell - gr) / 2), a = X(q[0] + 1), b = X(bc), c2 = X(bc + bw), d2 = X(q[1]); ctx.fillStyle = 'rgba(58,52,62,.92)'; ctx.fillRect(Math.min(a, b), yy, Math.abs(b - a), gr); ctx.fillRect(Math.min(c2, d2), yy, Math.abs(d2 - c2), gr);
          ctx.drawImage(Pc, enCara[0], enCara[1], pw, ph); }
        else { const e = sm((fu - .22) / .3), bal = Math.sin(t * 3.1 + nid) * .22 * e, cu = [hp[0] + Math.sin(bal) * (ph + 2 * cell), hp[1] + 1.5 * cell + Math.cos(bal) * 2 * cell], px = lerp(enCara[0] + pw / 2, cu[0], e), py = lerp(enCara[1], cu[1], e);
          ctx.strokeStyle = `rgba(58,52,62,${.9 * e})`; ctx.lineWidth = Math.max(1, cell * .34); ctx.beginPath(); ctx.moveTo(hp[0], hp[1]); ctx.lineTo(px, py + cell); ctx.stroke();
          ctx.translate(px, py); ctx.rotate(bal * .8); ctx.drawImage(Pc, -pw / 2, 0, pw, ph); ctx.setTransform(1, 0, 0, 1, 0, 0); } }
      ctx.restore(); T0();
      patFedoraPxCV(Hc, hp[0], hp[1] + cell, cell, hr, { a: A, flip: o.flip }); }
    if (o.after) o.after(); } }); }

/* =========================== LA VISIÓN DE LA COPIA (pantalla) =========================== */
/* un letrero de máquina (Space Mono, verde pálido, sobre su placa oscura) que se escribe solo: devuelve el ancho del texto entero */
function patTxtCV(txt, x, y, px, edad, o = {}) { const n = o.cps === 0 ? txt.length : Math.max(0, Math.min(txt.length, Math.floor(edad * (o.cps ?? 28)))), s = txt.slice(0, n), A = o.a ?? 1; ctx.font = `700 ${px}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(s).width, wt = ctx.measureText(txt).width, x0 = o.dcha ? x - wt : o.centro ? x - wt / 2 : x, cur = edad >= 0 && (n < txt.length || (o.cursor && Math.floor(edad * 3) % 2 === 0));
  if (o.fondo !== false && n > 0) { ctx.fillStyle = `rgba(8,14,11,${(o.placa ?? .6) * A})`; ctx.fillRect(x0 - px * .36, y - px * .72, w + px * (cur ? 1.36 : .72), px * 1.44); }
  ctx.fillStyle = `rgba(4,8,6,${.8 * A})`; ctx.fillText(s, x0 + px * .06, y + px * .07); ctx.fillStyle = `rgba(${o.col ?? PAT_CV.VERDE},${A})`; ctx.fillText(s, x0, y);
  if (cur) ctx.fillRect(x0 + w + px * .12, y - px * .46, px * .5, px * .92); return wt; }
/* LO QUE VE LA COPIA: se dibuja ENCIMA de la escena ya pintada (después de postFx, con la cámara de la escena todavía puesta). Es la visión de
   «Solo para tus votos» (visionCopiaSV), más ligera: en Almagre no da miedo. Nunca ctx.filter: el gris es un relleno en `saturation`.
   o.a (0…1: todo) · o.gris (0…1: cuánto tiñe de gris de fotocopia; 1 por la mañana; al final del día, .15: los letreros sobre el color)
   o.lineas = [[t0, 'TEXTO'], …]: se escriben letra a letra, en columna, abajo a la izquierda (la última queda en o.pie = .7 del alto: por encima
     de la caja de diálogo; si la caja va arriba y estorban, o.pie más bajo)
   o.cajas = [{ x0, x1, y0, y1, z, txt, t0 }, …]: EN EL MUNDO (cm; y0, y1 = alturas): un recuadro que se cierra sobre algo y lo rotula (o.t0: cuándo;
     sin él, desde siempre; abajo: true = la etiqueta debajo; px: el cuerpo de la letra, 22; centro: true = etiqueta centrada). cajaVisionCV da la
     de un personaje. También valen en pantalla, como en visionCopiaSV: { x, y, w, h } en 0…1
   o.contador = { txt: 'INCIDENCIAS', n: 0, t0, cada }: arriba a la izquierda, un contador que late: desde t0 vuelve a comprobar cada `cada`
     segundos (1,6) y el número da un latido (ts: [t…] = los instantes exactos, en vez de t0 y cada; n puede ser una lista: un valor por latido).
     Debajo, la barrita de la espera, que se llena de un latido al siguiente
   o.cabecera (el rótulo de arriba a la derecha: 'MODO: LECTURA'; false: sin él), o.barra (false: sin la barra del escáner, que aquí es fina y lenta) */
function visionCV(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; const k = insK(), gr = clamp(o.gris ?? 1), V = PAT_CV.VERDE, m = 30 * k, fr = Math.floor(t * 12);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* 1 · el gris de fotocopia (un solo relleno de pantalla), un velo claro y un poco de grano */
  if (gr > .02) { ctx.globalAlpha = A * gr; ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(226,238,232,.1)'; ctx.fillRect(0, 0, W, H);
    if (gr > .35) { const kk = Math.max(1, Math.round(1.5 * k)), n = 170; for (const [col, sd] of [['rgba(10,13,12,.4)', 1.3], ['rgba(250,253,251,.34)', 5.9]]) { ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < n; i++) { const x = hsh(i + sd, fr * .713 + sd) * W, y = hsh(i * 1.7 + sd, fr * .377 + 2.1) * H; ctx.rect(x | 0, y | 0, i % 5 ? kk : kk * 2, kk); } ctx.fill(); }
      ctx.fillStyle = 'rgba(14,18,16,.07)'; ctx.fillRect(Math.round(W * .312), 0, Math.max(1, Math.round(2 * k)), H); } }
  ctx.globalAlpha = A;
  /* 2 · la barra del escáner: una raya fina que baja despacio (3,6 s) */
  if (o.barra !== false) { const u = ((t / 3.6) % 1 + 1) % 1, yb = u * (H + 100 * k) - 50 * k, al = .35 + .65 * gr, g = ctx.createLinearGradient(0, yb - 60 * k, 0, yb); g.addColorStop(0, `rgba(${V},0)`); g.addColorStop(1, `rgba(${V},${.13 * al})`);
    ctx.fillStyle = g; ctx.fillRect(0, yb - 60 * k, W, 60 * k); ctx.fillStyle = `rgba(236,255,244,${.5 * al})`; ctx.fillRect(0, yb, W, Math.max(1, 1.6 * k)); }
  /* 3 · los cuatro corchetes, finos, y la cabecera */
  { const L = 40 * k; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.beginPath(); for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? W - m : m, y = sy ? H - m : m, dx = sx ? -L : L, dy = sy ? -L : L; ctx.moveTo(x + dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy); }
    ctx.strokeStyle = 'rgba(8,12,10,.5)'; ctx.lineWidth = Math.max(2.5, 4.4 * k); ctx.stroke(); ctx.strokeStyle = `rgba(${V},.92)`; ctx.lineWidth = Math.max(1.2, 2 * k); ctx.stroke();
    if (o.cabecera !== false) { const wt = patTxtCV(o.cabecera || 'MODO: LECTURA', W - m - 18 * k, m + 26 * k, 17 * k, 99, { dcha: true, a: .9 * A, cps: 0 }); if (Math.floor(t * 1.4) % 2 === 0) { ctx.fillStyle = `rgba(${V},${.9 * A})`; ctx.fillRect(W - m - 18 * k - wt - 22 * k, m + 26 * k - 5 * k, 10 * k, 10 * k); } } }
  /* 4 · las cajas: llegan grandes, se cierran sobre la cosa (0,28 s), parpadean un instante y sacan su etiqueta */
  for (const c of o.cajas || []) { const e = t - (c.t0 ?? -99); if (e < 0) continue; let x0, y0, w, h;
    if (c.x0 != null) { if (c.z - CAM.z < 20) continue; const a = toPx(PJ(c.x0, -(c.y1 ?? 0), c.z)), b = toPx(PJ(c.x1, -(c.y0 ?? 0), c.z)); x0 = Math.min(a[0], b[0]); w = Math.abs(b[0] - a[0]); y0 = Math.min(a[1], b[1]); h = Math.abs(b[1] - a[1]); } else { x0 = c.x * W; y0 = c.y * H; w = c.w * W; h = c.h * H; }
    const q = clamp(e / .28), ex = (1 - sm(q)) * .7, par = e < .5 && Math.floor(e * 22) % 2 === 1; if (par) continue; x0 -= w * ex / 2; y0 -= h * ex / 2; w *= 1 + ex; h *= 1 + ex; const l = Math.max(4 * k, Math.min(w, h) * .26);
    ctx.strokeStyle = `rgba(${V},${.34 * q * A})`; ctx.lineWidth = Math.max(1, 1.1 * k); ctx.strokeRect(x0, y0, w, h);
    const esq = () => { ctx.beginPath(); for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? x0 + w : x0, y = sy ? y0 + h : y0, dx = sx ? -l : l, dy = sy ? -l : l; ctx.moveTo(x + dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy); } ctx.stroke(); };
    ctx.strokeStyle = `rgba(8,12,10,${.55 * q * A})`; ctx.lineWidth = Math.max(2.5, 4.6 * k); esq(); ctx.strokeStyle = `rgba(${V},${q * A})`; ctx.lineWidth = Math.max(1.4, 2.4 * k); esq();
    if (c.txt && e > .3) { const px = (c.px ?? 22) * k, abajo = c.abajo ?? (y0 - px * 1.2 < m + 50 * k), ty = abajo ? y0 + h + px * .98 : y0 - px * .9; ctx.font = `700 ${px}px "Space Mono", monospace`; const wt = ctx.measureText(c.txt).width, tx = c.centro ? clamp(x0 + w / 2, m + wt / 2 + 8 * k, W - m - wt / 2 - 8 * k) : clamp(x0, m + 8 * k, Math.max(m + 8 * k, W - m - 8 * k - wt));
      patTxtCV(c.txt, tx, ty, px, e - .3, { centro: c.centro, cursor: e < 1.4 + c.txt.length / 28, a: A }); } }
  /* 5 · el contador que late */
  if (o.contador) { const C = o.contador, cada = C.cada ?? 1.6, ts = C.ts && C.ts.length ? C.ts : null, t0 = C.t0 ?? (ts ? ts[0] - .7 : 0), e0 = t - t0;
    if (e0 >= 0) { let nb, ult, sig; if (ts) { nb = 0; for (const q of ts) if (t >= q) nb++; ult = nb ? ts[nb - 1] : null; sig = ts[nb] ?? null; } else { nb = Math.floor(e0 / cada) + 1; ult = t0 + (nb - 1) * cada; sig = ult + cada; }
      const px = 30 * k, x = (C.x != null ? C.x * W : m + 26 * k), y = (C.y != null ? C.y * H : m + 40 * k), rot = (C.txt ?? 'INCIDENCIAS') + ': ', val = String(Array.isArray(C.n) ? C.n[Math.max(0, Math.min(C.n.length - 1, nb - 1))] : (C.n ?? 0)), lat = ult == null ? 0 : Math.exp(-(t - ult) * 5.5);
      ctx.font = `700 ${px}px "Space Mono", monospace`; const wr = ctx.measureText(rot).width, wv = ctx.measureText(val).width, escr = Math.min(rot.length, Math.floor(e0 * 28));
      ctx.fillStyle = `rgba(8,14,11,${.6 * A})`; ctx.fillRect(x - px * .36, y - px * .72, (escr < rot.length ? ctx.measureText(rot.slice(0, escr)).width : wr + wv + px * .5) + px * .72, px * 1.44 + 12 * k);
      patTxtCV(rot, x, y, px, e0, { fondo: false, a: A });
      if (escr >= rot.length && nb > 0) { const s = 1 + .5 * lat; ctx.save(); ctx.translate(x + wr + wv / 2, y); ctx.scale(s, s); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${px}px "Space Mono", monospace`; ctx.fillStyle = `rgba(4,8,6,${.8 * A})`; ctx.fillText(val, px * .06, px * .07); ctx.fillStyle = `rgba(${lerp(190, 255, lat) | 0},255,${lerp(214, 250, lat) | 0},${A})`; ctx.fillText(val, 0, 0); ctx.restore();
        if (lat > .03) { ctx.strokeStyle = `rgba(${V},${lat * .8 * A})`; ctx.lineWidth = Math.max(1, 2 * k); const rr = px * (.7 + (1 - lat) * 1.1); ctx.strokeRect(x + wr + wv / 2 - rr, y - rr, rr * 2, rr * 2); } }
      if (escr >= rot.length) { const bw = wr + wv, by = y + px * .74, u = ult != null && sig != null ? clamp((t - ult) / (sig - ult)) : ult != null ? 1 : 0; ctx.fillStyle = `rgba(${V},${.25 * A})`; ctx.fillRect(x, by, bw, 3 * k); ctx.fillStyle = `rgba(${V},${.9 * A})`; ctx.fillRect(x, by, bw * u, 3 * k); } } }
  /* 6 · la columna de letreros, abajo a la izquierda */
  { const Ls = o.lineas || [], lh = 40 * k, yb = H * (o.pie ?? .7), x = m + 26 * k, ult = Ls.reduce((a, l, i) => t >= l[0] ? i : a, -1);
    Ls.forEach(([t0, txt], i) => { if (t < t0) return; let px = 28 * k; ctx.font = `700 ${px}px "Space Mono", monospace`; const wt = ctx.measureText(txt).width, cabe = W - 2 * x - px; if (wt > cabe) px *= cabe / wt; patTxtCV(txt, x, yb - (Ls.length - 1 - i) * lh, px, t - t0, { cursor: i === ult, a: A }); }); }
  ctx.restore(); T0(); }
/* LA CAJA DE UN PERSONAJE para visionCV: lo enmarca entero (o.cara: solo la mitad de arriba) con o.m cm de margen (5). (x, z) = sus pies; o.y = la
   altura de lo que pisa; o.txt, o.t0 y lo demás pasan a la caja. id = un sprite del elenco, o 'copia' (su cartulina) */
function cajaVisionCV(id, x, z, o = {}) { const m = o.m ?? 5, y = o.y ?? 0; let w, h, dx = 0;
  if (id === 'copia') { w = PAT_CV.WC; h = PAT_CV.HC; } else { const E = ELENCO[id] || ELENCO.teo, c = elencoCanvas(ELENCO[id] ? id : 'teo', {}), B = cajaTP(c); w = (B.r - B.l + 1) * E.cell; h = (c.height - B.top) * E.cell; dx = ((B.l + B.r + 1) / 2 - ((c.foot ?? c.width / 2) + .5)) * E.cell * (o.flip ? -1 : 1); }
  const { m: _m, y: _y, cara, flip, ...resto } = o; return { x0: x + dx - w / 2 - m, x1: x + dx + w / 2 + m, y0: y + (cara ? h * .45 : 0) - (cara ? 0 : m * .4), y1: y + h + m, z, ...resto }; }

/* =========================== EL FAROL DE PILOTO =========================== */
/* la llamita azul de Piloto (la de llamaVelaOC, sin sus luces de capa): la base en (px, py) px, alto h px. o.ojos, o.happy, o.blink, k = cuánto arde */
function patLlamaCV(T, px, py, h, k = 1, o = {}) { const sd = 3, fl = .86 + .1 * Math.sin(T * 13 + sd * 7) + .05 * Math.sin(T * 29 + sd), hh = h * fl * k, w = h * .44 * (.9 + .1 * k), sw = Math.sin(T * 5 + sd * 3) * w * .16;
  const forma = q => { ctx.beginPath(); ctx.moveTo(px - w * q / 2, py - hh * .18); ctx.quadraticCurveTo(px - w * q * .6, py - hh * .62, px + sw, py - hh * (q > .9 ? 1 : .55 + .45 * q)); ctx.quadraticCurveTo(px + w * q * .6, py - hh * .62, px + w * q / 2, py - hh * .18); ctx.arc(px, py - hh * .18, w * q / 2, 0, PI); ctx.closePath(); };
  forma(1); ctx.fillStyle = 'rgba(70,110,250,.92)'; ctx.fill(); forma(.72); ctx.fillStyle = 'rgba(140,190,255,.96)'; ctx.fill(); forma(.42); ctx.fillStyle = 'rgb(226,240,255)'; ctx.fill();
  if (o.ojos !== false && k > .5) { const e = Math.max(1, Math.round(h * .13)), ey = Math.round(py - hh * .46), gap = Math.max(1, Math.round(h * .08));
    for (const sdx of [-1, 1]) { const ex = Math.round(px + sw * .5 + sdx * (gap + e / 2) - e / 2); ctx.fillStyle = 'rgb(30,44,120)'; ctx.fillRect(ex - Math.max(1, e * .25), ey - e * .2, e * 1.5, e * 1.5); ctx.fillStyle = '#fff';
      if (o.happy) { ctx.fillRect(ex, ey, Math.ceil(e / 2), Math.ceil(e / 2)); ctx.fillRect(ex + e / 2, ey - e / 2, Math.ceil(e / 2), Math.ceil(e / 2)); ctx.fillRect(ex + e, ey, Math.ceil(e / 2), Math.ceil(e / 2)); } else if (o.blink) ctx.fillRect(ex, ey + e * .6, e, Math.max(1, e * .4)); else ctx.fillRect(ex, ey, e, e); } } }
/* EL FAROL DE LATÓN DE MANO, con su asa y, detrás de su ojo de buey (el del horno), PILOTO: la llamita azul de dos ojos. Mide 14 × 26 cm × o.k.
   (x, altura y, z) = el centro de su base (en el suelo, sobre un velador) o, con o.cuelga, EL PUNTO DEL QUE CUELGA (lo alto del asa: la punta
   del ala); o.rot (rad): se mece desde ese punto (o se inclina sobre la base). o.t (el instante; sin darlo, el de la escena: T_TP)
   o.ojos (true; false: la llama sin ojos: dormido), o.happy, o.blink (sin darlo, parpadea solo), o.llama (0…1: cuánto arde: 1),
   o.calor (0…1: el aire que tiembla encima), o.luz (0…1: su luz en las capas de luz: solo de noche o en la cocina; de día es cara y no se ve),
   o.asa (0…1: el asa caída hacia un lado, cuando está posado: 0), o.a, o.marca (false: no registra dónde está Piloto para su caja de diálogo)
   Devuelve { x, y } de mundo del centro de la ventanita. */
function farolCV(x, y, z, o = {}) { if (z - CAM.z < 15) return null; const T = o.t ?? T_TP, K = o.k ?? 1, Q = cosaPxRR(x, y, z, K); if (!Q) return null; const u = Q.u, rot = o.rot ?? 0, cu = !!o.cuelga, ALTO_F = 26, VY = 8.8, VR = 4.7, A = o.a ?? 1, ll = clamp(o.llama ?? 1), asa = cu ? 0 : clamp(o.asa ?? 0);
  /* el centro de la ventanita, en el mundo y en px */
  const d = cu ? -(ALTO_F - VY) : VY, wx = x + Math.sin(rot) * d * K, wy = y + Math.cos(rot) * d * K;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A;
  if (!cu) { ctx.fillStyle = `rgba(30,22,34,${.3 * A})`; ctx.beginPath(); ctx.ellipse(Q.X, Q.Y, 8.6 * u, 1.9 * u, 0, 0, TAU); ctx.fill(); }
  ctx.translate(Q.X, Q.Y); if (rot) ctx.rotate(rot); if (cu) ctx.translate(0, ALTO_F * u); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const R = (x0, y0, w, h) => ctx.fillRect(x0 * u, -y0 * u - h * u, w * u, h * u), laton = (x0, x1) => { const g = ctx.createLinearGradient(x0 * u, 0, x1 * u, 0); g.addColorStop(0, 'rgb(150,112,48)'); g.addColorStop(.3, 'rgb(244,212,128)'); g.addColorStop(.62, 'rgb(198,152,66)'); g.addColorStop(1, 'rgb(112,80,36)'); return g; };
  /* el asa (por detrás): un alambre de latón de pivote a pivote */
  { const ax = lerp(0, 9.5, asa), ay = lerp(ALTO_F + 3.4, 15.5, asa); ctx.strokeStyle = 'rgb(96,70,34)'; ctx.lineWidth = Math.max(1.4, 1.05 * u); ctx.beginPath(); ctx.moveTo(-6 * u, -15.6 * u); ctx.bezierCurveTo((-7.5 + ax) * u, -ay * u, (7.5 + ax) * u, -ay * u, 6 * u, -15.6 * u); ctx.stroke();
    ctx.strokeStyle = 'rgb(226,190,110)'; ctx.lineWidth = Math.max(.7, .4 * u); ctx.beginPath(); ctx.moveTo(-6 * u, -15.6 * u); ctx.bezierCurveTo((-7.5 + ax) * u, -ay * u, (7.5 + ax) * u, -ay * u, 6 * u, -15.6 * u); ctx.stroke(); }
  /* la base, el cuerpo, el tejadillo y el respiradero */
  ctx.fillStyle = 'rgb(74,54,30)'; R(-7.4, -.2, 14.8, 2.4); ctx.fillStyle = laton(-7, 7); R(-7, 0, 14, 1.9);
  ctx.fillStyle = 'rgb(74,54,30)'; R(-6.5, 1.7, 13, 14.2); ctx.fillStyle = laton(-6.1, 6.1); R(-6.1, 1.9, 12.2, 13.8);
  ctx.fillStyle = 'rgba(90,62,28,.55)'; for (const [rx, ry] of [[-4.9, 3.1], [4.9, 3.1], [-4.9, 14.5], [4.9, 14.5]]) { ctx.beginPath(); ctx.arc(rx * u, -ry * u, Math.max(.7, .5 * u), 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(74,54,30)'; ctx.beginPath(); ctx.moveTo(-7.6 * u, -15.5 * u); ctx.lineTo(7.6 * u, -15.5 * u); ctx.lineTo(3.4 * u, -19.6 * u); ctx.lineTo(-3.4 * u, -19.6 * u); ctx.closePath(); ctx.fill();
  ctx.fillStyle = laton(-7, 7); ctx.beginPath(); ctx.moveTo(-6.9 * u, -15.8 * u); ctx.lineTo(6.9 * u, -15.8 * u); ctx.lineTo(3 * u, -19.2 * u); ctx.lineTo(-3 * u, -19.2 * u); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(74,54,30)'; R(-2.5, 19.2, 5, 2.4); ctx.fillStyle = laton(-2.2, 2.2); R(-2.1, 19.4, 4.2, 1.9); ctx.fillStyle = 'rgba(40,28,20,.8)'; R(-1.3, 19.9, .8, .9); R(.5, 19.9, .8, .9);
  /* el ojo de buey: el aro con sus remaches, lo oscuro de dentro, la llamita y el cristal */
  { const cy = -VY * u, Rr = VR * u; ctx.fillStyle = 'rgb(104,76,34)'; ctx.beginPath(); ctx.arc(0, cy, Rr * 1.24, 0, TAU); ctx.fill(); const g = ctx.createLinearGradient(-Rr, cy - Rr, Rr, cy + Rr); g.addColorStop(0, 'rgb(246,216,136)'); g.addColorStop(.5, 'rgb(196,150,66)'); g.addColorStop(1, 'rgb(118,84,38)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, cy, Rr * 1.15, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(24,22,34)'; ctx.beginPath(); ctx.arc(0, cy, Rr, 0, TAU); ctx.fill();
    if (u > 1.6) { ctx.fillStyle = 'rgb(92,66,30)'; for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + .39; ctx.beginPath(); ctx.arc(Math.cos(a) * Rr * 1.08, cy + Math.sin(a) * Rr * 1.08, Math.max(.6, Rr * .055), 0, TAU); ctx.fill(); } }
    ctx.save(); ctx.beginPath(); ctx.arc(0, cy, Rr * .96, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(60,72,120,.6)'; ctx.fillRect(-Rr, cy + Rr * .58, Rr * 2, Rr);
    if (ll > .02) { const gl = ctx.createRadialGradient(0, cy, 0, 0, cy, Rr); gl.addColorStop(0, `rgba(120,170,255,${.42 * ll})`); gl.addColorStop(1, 'rgba(120,170,255,0)'); ctx.fillStyle = gl; ctx.fillRect(-Rr, cy - Rr, Rr * 2, Rr * 2);
      patLlamaCV(T, 0, cy + Rr * .62, Rr * 1.5, ll, { ojos: o.ojos ?? true, happy: o.happy, blink: o.blink ?? blinkAt(T, 12) }); }
    ctx.restore(); ctx.fillStyle = 'rgba(170,160,150,.13)'; ctx.beginPath(); ctx.arc(0, cy, Rr, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, Rr * .1); ctx.beginPath(); ctx.arc(0, cy, Rr * .74, PI * 1.1, PI * 1.45); ctx.stroke();
    /* el resplandor azul, que se sale del aro */
    if (ll > .02) { ctx.globalCompositeOperation = 'lighter'; const g2 = ctx.createRadialGradient(0, cy, Rr * .4, 0, cy, Rr * 2.6); g2.addColorStop(0, `rgba(110,160,255,${.22 * ll * A})`); g2.addColorStop(1, 'rgba(110,160,255,0)'); ctx.fillStyle = g2; ctx.fillRect(-Rr * 2.6, cy - Rr * 2.6, Rr * 5.2, Rr * 5.2); ctx.globalCompositeOperation = 'source-over'; } }
  ctx.restore(); T0();
  if ((o.luz ?? 0) > .02 && ll > .02) { const p = PJ(wx, -wy, z), cz = Math.max(1, CAM.zoom * .7); LGT(p[0], p[1], 46 * K * PS(z) / cz, '120,170,255', .34 * o.luz * ll); LGF(p[0], p[1], 9 * K * PS(z), '170,210,255', .3 * o.luz * ll); }
  if ((o.calor ?? 0) > .02 && typeof calorTN === 'function') calorTN(T, wx, wy + 12 * K, z, .55 * K * clamp(o.calor));
  if (o.marca !== false) posMark('octavo', wx, wy - 6, z, 12);
  return { x: wx, y: wy }; }

/* =========================== EL NÚMERO DEL ESPEJO =========================== */
/* LA COREOGRAFÍA («Sopa de ganso»): lo que hace Ramiro en cada instante y lo que hace la Copia después, siempre con su barra de escáner: un gesto
   por compás. En cada gesto (en t): Ramiro lo hace; de t + ecoScan[0] a t + ecoScan[1] LA BARRA le imprime a ella la postura (el «chuc»); y en
   t + eco ella se mueve (salta, gira, se inclina). t0 = cuándo empieza; dur = cuánto dura (7,2 s). Los instantes salen de SON_CV.espejo
   ([[t, gesto], …]), SON_CV.eco y SON_CV.ecoScan si existen (entonces t0 y dur no cuentan); si no, los gestos se reparten en dur, el eco es medio
   compás y la barra, su segunda mitad. o.gestos = otra lista ([[t, gesto], …], o ['baja', …] para repartirla en dur), o.eco, o.ecoScan,
   o.de (la postura con que llegan los dos: 'alaArriba', la del amago).
   Los gestos: 'baja' (baja el ala / la barra le imprime el ala bajada) · 'salto' (un saltito / se lo imprime —en el aire, con su sombra— y da un
   saltito) · 'vuelta' (una vuelta / una vuelta de peonza) · 'asoma' (se asoma por un lado, hacia la cámara / se lo imprime y se inclina hacia el
   mismo lado) · 'saludo' (se quita el sombrero y saluda / la barra la deja sin sombrero, con la fedora en el ala, y se inclina) · 'reverencia' ·
   'arriba' (levanta el ala)
   Devuelve { r, c, g, i, gestos, ecos, barras, eco, fin }:
     r (Ramiro) = { pose, dx, dz, y, flip, sombrero, quita, sx, sy, rot, farolLado: 'detras' }  → ramiroCV(put_, t, RX, RZ, { ...E.r, farol: true })
     c (la Copia) = { pose, poseDe, scan, dx, dz, y, rot, peonza }          → copiaCV(put_, t, CX, CZ, { ...E.c })
   (dx y dz ya son opciones de los dos: no se suman a mano). g = el gesto en curso (o null), i = su número; gestos = [[t, gesto], …] (los de
   Ramiro), barras = [[a, b], …] (cada barra) y ecos = [[t, gesto], …] (cuándo se mueve ella); fin = ya ha acabado (los dos se quedan como acaban:
   él, con el sombrero en el ala; ella, con el saludo impreso). */
function espejoCV(t, t0, dur = 7.2, o = {}) { const S = typeof SON_CV !== 'undefined' && SON_CV ? SON_CV : null, dada = o.gestos || (S && (S.espejo || (S.CVESP && S.CVESP.espejo))) || null; let G;
  if (dada && dada.length && Array.isArray(dada[0])) G = dada.map(q => [q[0], q[1]]); else { const N = dada && dada.length ? dada : ['baja', 'salto', 'vuelta', 'asoma', 'saludo'], c = dur / N.length; G = N.map((g, i) => [t0 + .1 + i * c, g]); }
  const comp = G.length > 1 ? (G[G.length - 1][0] - G[0][0]) / (G.length - 1) : dur, eco = o.eco ?? (S && (S.eco ?? (S.CVESP && S.CVESP.eco))) ?? comp * .5, de = o.de === undefined ? 'alaArriba' : o.de, ES = o.ecoScan || (S && (S.ecoScan || (S.CVESP && S.CVESP.ecoScan))) || [eco * .5, eco * .97];
  const r = { pose: de, dx: 0, dz: 0, y: 0, flip: false, sombrero: 'puesto', quita: 1, sx: 1, sy: 1, rot: 0, farolLado: 'detras' }, c = { pose: de, poseDe: de, scan: 1, dx: 0, dz: 0, y: 0, rot: 0, peonza: 0 }, pulso = (e, d, fi = .18, fo = .2) => clamp(Math.min(e / fi, (d - e) / fo));
  const IMP = { baja: null, salto: 'salto', vuelta: null, asoma: 'asoma', saludo: 'saludo', reverencia: 'reverencia', arriba: 'alaArriba' }; let g = null, gi = -1;
  G.forEach(([ti, ge], i) => { const e = t - ti, sig = i < G.length - 1 ? G[i + 1][0] - ti : comp; if (e < 0) return; gi = i; g = e < sig ? ge : null; r.dx = r.dz = r.y = r.rot = 0; r.sx = r.sy = 1; r.flip = false;
    /* ----- Ramiro ----- */
    if (ge === 'baja') { r.pose = e < .12 ? 'alaArriba' : e < .26 ? 'block' : null; }
    else if (ge === 'arriba') { r.pose = e < .12 ? 'block' : 'alaArriba'; }
    else if (ge === 'salto') { r.pose = null; const d = .5; if (e < .1) r.sy = 1 - .14 * Math.sin(e / .1 * PI * .5); else if (e < d) { const v = (e - .1) / (d - .1); r.y = 17 * 4 * v * (1 - v); r.pose = 'salto'; } else if (e < d + .1) r.sy = 1 - .12 * Math.sin((e - d) / .1 * PI); }
    else if (ge === 'vuelta') { r.pose = null; const d = .62; if (e < d) { const an = TAU * sm(e / d), cs = Math.cos(an); r.sx = Math.max(.1, Math.abs(cs)); r.flip = cs < 0; r.y = 3 * Math.sin(e / d * PI); } }
    else if (ge === 'asoma') { const d = Math.min(sig * .82, 1.2), p = sm(pulso(e, d)); r.pose = p > .25 ? 'asoma' : null; r.dz = -36 * p; r.dx = 8 * p; r.rot = .1 * p; }
    else if (ge === 'saludo') { r.pose = null; r.sombrero = 'ala'; r.quita = clamp(e / .42); if (e > .5) r.rot = .09 * Math.sin(clamp((e - .5) / .5) * PI); }
    else if (ge === 'reverencia') { const d = Math.min(sig * .8, 1.1), p = pulso(e, d, .14, .18); r.pose = p > .3 ? 'reverencia' : null; }
    if (ge !== 'saludo' && r.sombrero === 'ala' && ge !== 'reverencia') { r.sombrero = e < .4 ? 'ala' : 'puesto'; r.quita = 1 - clamp(e / .4); }
    /* ----- la Copia, `eco` después: primero la barra; luego, lo que haya que mover ----- */
    if (e < ES[0]) return; const nueva = IMP[ge] === undefined ? ge : IMP[ge], m = e - eco; c.poseDe = c.pose; c.pose = nueva; c.scan = clamp((e - ES[0]) / Math.max(.05, ES[1] - ES[0])); if (c.scan >= 1) c.poseDe = c.pose;
    c.y = 0; c.rot = 0; c.dz = 0; c.dx = 0; c.peonza = 0;
    if (m > 0) { if (ge === 'salto') { const d = .4; if (m < d) { const v = m / d; c.y = 12 * 4 * v * (1 - v); c.rot = .05 * Math.sin(v * PI); } else if (m < d + .25) c.rot = -.05 * Math.sin((m - d) / .25 * PI * 2) * (1 - (m - d) / .25); }
      else if (ge === 'vuelta') { const d = .62; if (m < d) { c.peonza = sm(m / d); c.rot = .1 * Math.sin(m / d * PI); } }
      else if (ge === 'asoma') { const d = Math.min(sig * .7, 1), p = sm(pulso(m, d)); c.dz = -36 * p; c.dx = -8 * p; c.rot = -.16 * p; }
      else if (ge === 'saludo' || ge === 'reverencia') { if (m < .6) c.rot = -.11 * Math.sin(m / .6 * PI); } } });
  const fin = G.length ? t >= G[G.length - 1][0] + Math.max(comp, eco + .7) : true;
  return { r, c, g, i: gi, gestos: G, ecos: G.map(([ti, ge]) => [ti + eco, ge]), barras: G.map(([ti]) => [ti + ES[0], ti + ES[1]]), eco, fin }; }

/* =========================== EL RECUERDO: TRES VIÑETAS GRISES (pantalla) =========================== */
/* Tres marcos de papel gris de tóner que entran uno tras otro (cada o.cada = 1,4 s desde t0, o en o.ts = [t1, t2, t3]). En cada uno, en pequeño y
   en gris, un golpe del duelo de la copistería: el canto de ala, la patada voladora, la grulla. Ramiro (ORIGINAL) pega; la flecha va DE RAMIRO A
   LA COPIA; y el rótulo de máquina: PRIMERO: ORIGINAL. Se dibuja encima de la escena (después de postFx).
   o.a, o.y (dónde va el centro de la fila: .26 del alto), o.xs (los tres centros: [.19, .5, .81] del ancho), o.w (el ancho de cada viñeta: .27),
   o.rotulo ('PRIMERO: ORIGINAL'), o.fuera (0…1: se van, hacia arriba) */
function recuerdoCV(t, t0, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01 || t < t0 || typeof copiaFundaSV !== 'function') return; const k = insK(), cada = o.cada ?? 1.4, ts = o.ts || [t0, t0 + cada, t0 + 2 * cada], pw = (o.w ?? .27) * W, ph = pw * .66, xs = o.xs || [.19, .5, .81], fu = sm(clamp(o.fuera ?? 0));
  const GOL = [['chop', 'CANTO DE ALA', 0, 0, 0], ['kick', 'PATADA VOLADORA', .34, -.22, -.06], ['crane', 'LA GRULLA', 0, 0, .02]], rotulo = o.rotulo ?? 'PRIMERO: ORIGINAL', V = PAT_CV.VERDE;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 3; i++) { const e = t - ts[i]; if (e < 0) continue; const en = sm(clamp(e / .26)), [pose, nombre, sube, giro, masx] = GOL[i], cx = xs[i] * W, cy = (o.y ?? .26) * H - (i === 1 ? ph * .04 : 0) - (1 - en) * ph * .55 - fu * (ph * 1.4 + (o.y ?? .26) * H), rot = [-.03, .018, -.014][i] + (1 - en) * .12 * (i % 2 ? 1 : -1), al = A * clamp(e / .1);
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy)); ctx.rotate(rot); ctx.globalAlpha = al;
    ctx.fillStyle = 'rgba(8,10,14,.38)'; ctx.fillRect(-pw / 2 + 7 * k, -ph / 2 + 9 * k, pw, ph); ctx.fillStyle = 'rgb(226,228,226)'; ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
    ctx.save(); ctx.beginPath(); ctx.rect(-pw / 2, -ph / 2, pw, ph); ctx.clip();
    /* la copistería, en dos manchas: la pared y la moqueta */
    const suelo = ph * .33, cell = Math.max(1, Math.round(pw * .36 / 21)); ctx.fillStyle = 'rgb(196,200,199)'; ctx.fillRect(-pw / 2, -ph / 2, pw, ph / 2 + suelo); ctx.fillStyle = 'rgb(166,170,172)'; ctx.fillRect(-pw / 2, suelo, pw, ph / 2 - suelo); ctx.fillStyle = 'rgba(40,44,48,.22)'; ctx.fillRect(-pw / 2, suelo, pw, Math.max(1, 2 * k));
    /* el golpe: Ramiro llega (0–.3 s), pega (¡paf!) y se queda en la postura; la Copia tiembla */
    const lle = sm(clamp(e / .3)), pega = e - .3, tiem = pega > 0 ? Math.exp(-pega * 6) * Math.sin(pega * 50) : 0, xc = pw * .2, xr = lerp(-pw * .46, xc - (10.5 + 9.5 + masx * 21) * cell, lle), wC = 21 * cell, hC = 22 * cell;
    ctx.save(); ctx.translate(Math.round(xc + tiem * 2.2 * k), Math.round(suelo)); ctx.fillStyle = 'rgba(22,22,36,.28)'; ctx.fillRect(-wC / 2, -cell * .4, wC, cell * 1.2); copiaFundaSV(ctx, t, copiaTonerSV({ spy: true, shades: true }), cell, { flip: true, sello: 1, brillo: false, a: al }); ctx.restore(); ctx.globalAlpha = al;
    { const R = peleaTonerTN({ p: pose, eye: 'f' }), yr = suelo - sube * hC * lle; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(xr), Math.round(yr)); ctx.fillStyle = `rgba(22,22,36,${.26 * (1 - sube * lle * .7)})`; ctx.fillRect(-7 * cell, (sube * hC * lle) - cell * .4, 14 * cell, cell * 1.4); if (giro) ctx.rotate(giro * lle);
      ctx.drawImage(R, -(R.foot + .5) * cell, -R.height * cell, R.width * cell, R.height * cell); ctx.restore(); }
    /* ¡paf!: la estrella, donde el canto de la cartulina */
    if (pega > 0 && pega < .34) { const u = pega / .34, R0 = (10 + 18 * (1 - (1 - u) * (1 - u))) * k, px = xc - wC / 2 - 2 * k, py = suelo - hC * [.62, .7, .5][i]; ctx.save(); ctx.translate(px, py); ctx.globalAlpha = al * clamp((1 - u) * 2.5);
      for (const [rr, col] of [[1.18, '#17121c'], [1, '#f4f4f0'], [.56, '#9a9c9e']]) { ctx.beginPath(); for (let j = 0; j < 18; j++) { const an = j / 18 * TAU + i, r = (j % 2 ? .48 : 1) * R0 * rr * (j % 2 ? 1 : .8 + .4 * hsh(j, i + 1)); ctx[j ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } ctx.restore(); ctx.globalAlpha = al; }
    ctx.restore();
    /* todo, a gris de tóner (el sello morado también), y las rayas del tambor */
    ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); ctx.globalCompositeOperation = 'source-over';
    for (let j = 0; j < 9; j++) { ctx.fillStyle = `rgba(20,22,24,${.05 + hsh(j, i * 3.1) * .08})`; ctx.fillRect(-pw / 2, -ph / 2 + hsh(j, i + 7.7) * ph, pw, Math.max(1, (1 + hsh(j, 2.2) * 2.4) * k)); } ctx.fillStyle = 'rgba(20,22,24,.08)'; ctx.fillRect(-pw / 2 + pw * (.3 + .1 * i), -ph / 2, Math.max(1, 2 * k), ph);
    ctx.strokeStyle = 'rgb(40,42,46)'; ctx.lineWidth = Math.max(2, 3.4 * k); ctx.strokeRect(-pw / 2, -ph / 2, pw, ph); ctx.strokeStyle = 'rgba(250,250,248,.8)'; ctx.lineWidth = Math.max(1, 1.2 * k); ctx.strokeRect(-pw / 2 + 5 * k, -ph / 2 + 5 * k, pw - 10 * k, ph - 10 * k);
    /* quién es quién, la flecha (de Ramiro a la Copia) y el rótulo */
    { const px = Math.max(8, 13 * k), ya = ph / 2 - 19 * k, xo = xr - 1.5 * cell, fl = sm(clamp((e - .42) / .34)); ctx.font = `700 ${px}px "Space Mono", monospace`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; const eti = (s, x) => { const w = ctx.measureText(s).width; ctx.fillStyle = 'rgba(30,32,36,.88)'; ctx.fillRect(x - w / 2 - px * .4, ya - px * .75, w + px * .8, px * 1.5); ctx.fillStyle = 'rgb(240,242,240)'; ctx.fillText(s, x, ya + px * .04); return w; };
      if (e > .3) { const w1 = eti('ORIGINAL', xo), w2 = eti('COPIA', xc), xa = xo + w1 / 2 + px * .8, xb = xc - w2 / 2 - px * .8, xf = lerp(xa, xb, fl); if (fl > 0 && xb > xa) { for (const [col, lw] of [['rgb(250,250,248)', 7.5], ['rgb(30,32,36)', 4]]) { ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = lw * k; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xf - 4 * k, ya); ctx.stroke(); const hf = (lw > 5 ? 11 : 8.5) * k; ctx.beginPath(); ctx.moveTo(xf + (lw > 5 ? 3 * k : 0), ya); ctx.lineTo(xf - hf, ya - hf * .7); ctx.lineTo(xf - hf, ya + hf * .7); ctx.closePath(); ctx.fill(); } } }
      ctx.textAlign = 'left'; ctx.font = `700 ${Math.max(7, 10.5 * k)}px "Space Mono", monospace`; ctx.fillStyle = 'rgba(30,32,36,.8)'; ctx.fillText(`${i + 1}/3 · ${nombre}`, -pw / 2 + 13 * k, -ph / 2 + 20 * k);
      if (e > .62) patTxtCV(rotulo, 0, ph / 2 + 4 * k, Math.max(10, 23 * k), e - .62, { centro: true, placa: .86, cursor: i === 2 || t < (ts[i + 1] ?? 1e9), a: al }); }
    ctx.restore(); }
  ctx.restore(); T0(); }

LOAD_MO.push(['Recortando fedoras de cartón…', () => { for (const p of ['alaArriba', 'salto', 'asoma', 'reverencia']) { peleaTonerTN({ p }); peleaTonerTN({ p, beak: 1 }); } for (const f of [{ p: 'stand', hat: 0 }, { p: 'saludo', hat: 0 }]) { peleaTonerTN(f); peleaTonerTN({ ...f, beak: 1 }); }
  for (const id in PAT_CV.TALLA) if (ELENCO[id]) { patFedoraCV(36 * PAT_CV.TALLA[id][0] / ELENCO[id].cell, (id.length * 3 + id.charCodeAt(0) + id.charCodeAt(id.length - 1)) % 7); patCabezaCV(id, {}); } patFedoraCV(14, 0); }]);

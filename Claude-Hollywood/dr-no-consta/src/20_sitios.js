/* =====================================================================
   DR. NO CONSTA · LOS SITIOS (agente B)
   Lo público lleva el sufijo DN; las ayudas internas de este archivo empiezan por «sit». En las firmas, `y` y `h` son ALTURAS en cm (hacia
   arriba). Todo es función de `t`; nada guarda estado; sin ctx.filter. Lo que se pinta una vez va en LOAD_MO (abajo).

   · hazCieloDN(t, u, o) → { x, sx, ancho, pasa(x, z) }. LA LUZ DEL GRAN ESCÁNER QUE BARRE ALMAGRE. Se dibuja DESPUÉS del decorado (plazaMQ…)
       y ANTES de postFx. Una banda vertical de luz de fotocopiadora (núcleo blanco, borde verdoso, un zumbido: parpadeo fino y rayas de barrido)
       que cruza la pantalla de izquierda a derecha, anclada al mundo a la profundidad o.zRef (1000: la fuente): se mueve con la cámara, con
       paralaje. Por donde pasa, el mundo se queda EN GRIS (grisMT recortado a la banda) y detrás deja una estela gris que se apaga.
       u 0…1: la posición (0 entra por la izquierda, 1 sale por la derecha; fuera de pantalla en los dos extremos) · o.a 0…1 (1) ·
       o.ancho (260 cm) · o.gris (.95) · o.estela (1.8: cuántos anchos de estela gris) · o.dir (1; −1: de derecha a izquierda) ·
       o.x0, o.x1 (el recorrido en x de mundo; de serie, lo que se ve a la profundidad zRef más un margen) · o.zRef (1000).
       Devuelve x (la x de mundo de la banda en zRef), sx (su x en pantalla 0…1), ancho y pasa(x, z): dónde queda el punto (x, z) respecto a la
       banda, en anchos de banda (0: en medio; < 0: aún no ha llegado si dir = 1). Con eso la escena levanta cada copia gris cuando pasa la luz.
       Ej.: const Hz = hazCieloDN(t, seg(t, DNOCHO.haz, DNOCHO.haz + 2.6)); postFx(t, tonoPlazaMQ(10));
   · fuenteTopeDN(t, put_, o) → { llave, chorro, radio, k, mojaEn(x, z) }. LA FUENTE NUEVA CON LA LLAVE A TOPE (dentro de los items de
       plazaMQ: va en el mundo, por z). También vale fuenteTopeDN(t, x, z, o) (con o.put_ = el put_ de los items; sin él, lo pinta todo en el acto).
       La placa AGUAS DE ALMAGRE y la rueda de la llave son las de «Las burbujas son eternas» (fuenteNuevaCB: la rueda gira al abrir).
       o.abre: t0 (el segundo en que se gira la llave: la rueda gira 1 s, el chorro sube en 1,1 s, el abanico llega al suelo a los ~2 s y el
       agua cubre la plaza en ~4 s) · o.fuerza 0…1 (1) · o.corta: t1 (se cierra) · o.radio (1900 cm: hasta dónde moja) · o.chorros (20) ·
       o.placa: false (sin la placa ni la rueda) · o.x, o.z (PZ.FU).
       Pinta: la columna de 7 m, el abanico de chorros que caen en cortinas, las gotas que llueven por toda la plaza (en tres franjas de
       profundidad, delante y detrás de la gente), el adoquín mojado que se oscurece, los charcos que crecen con sus anillos y el brillo.
       mojaEn(x, z) → el segundo en que el agua llega a (x, z) (Infinity si no llega): para el ¡CHOF! de cada copia gris.
   · tejadoDN(t, o) → { escaner, barra, consola, pantalla, puerta, reserva, copia, ramiro, pct, pfff, jam }. EL TEJADO DE LA TORRE DE REJILLA
       (drawTejado de «Desde Rejilla con amor») DE DÍA, GRIS Y CON LLUVIA FINA: cielo cubierto, charcos con anillos, la caseta de la escalera,
       el Gran Escáner encendido con su barra de luz que recorre el cabezal a tempo (el chuc-chuc) y su haz hacia Almagre, la consola con
       «COPIANDO ALMAGRE 64 %». Pone él el gris (o.gris, .9) y después repinta en color la pantalla de la consola, la barra y la luz de la
       antena, y lo que traiga o.color(put_, t) (el clavel). OJO, como en «Sin tiempo para marchitarse»: el put_ de o.color PINTA EN EL ACTO,
       por delante de todo lo gris.
       o.pct (64: el porcentaje, 0…100) · o.atasco: t0 (el escáner se para en el 99 % con una sacudida; a los o.pfff = .6 s, ¡PFFFT!: la
       nube de tóner, folios que saltan, la barra en rojo y la consola en «ATASCO DE PAPEL · BANDEJA 2») · o.puerta 0…1 (la de la caseta) ·
       o.lluvia 0…1.5 (.8) · o.haz 0…1 (1) · o.mirror ([x, y, z]: el espejo corta el haz) · o.power (1) · o.pantallaColor: false ·
       o.items(put_, t), o.color(put_, t), o.fx(t), o.gris. Después, la escena: postFx(t, TONO_DN.tejado) y, si quiere, tejadoPostDN(t, o)
       (el ¡PFFFT! en pantalla).
   · sieteDN(t, o) → { ventanilla: [x, y, z], pasillo: [x, y, z], bote }. EL SIETE POR DENTRO (drawBusMN de «El mañana nunca muere»): la fila
       2, con la ventanilla y la lluvia en el cristal (gotas quietas, regueros que resbalan y rayas que corren con la marcha) y, fuera, la
       carretera gris y Rejilla. Los asientos de la fila 2: `ventanilla` y `pasillo` (y = BUS_MN.Y, 38: el cojín). La escena sienta a Ramiro y
       a la Copia en o.items (súmales `bote` a la y: el traqueteo). o.lluvia (1) · o.paisaje 0…1 (1: Rejilla en gris) · o.amanece (1: la
       mañana) · o.vel (1.2) · o.luz (.5: los fluorescentes) · o.gris (0: el interior en color; con más, gris y lo de o.color repintado) ·
       o.items, o.color, o.fx. Las cámaras, en SITIOS_DN.cam.siete*.
   · arcoDN(t, o) → { arco, antes, despues, mostrador, ascensor }. EL VESTÍBULO DE LA TORRE CON EL ARCO ESCÁNER (drawVestibuloDR), en gris.
       o.pita: [t…]: en cada instante el arco PITA: las luces en rojo, una cortina roja que parpadea y el letrero del arco, en rojo, con
       o.textos[i] (['EXPULSADO', 'EXPULSADA']); lo rojo se repinta en color después del gris. o.scan 0…1 (la cortina de luz que baja) ·
       o.ascensor 0…1 · o.planta ('0') · o.ranura: [x, z] | false (la máquina de las copias, que en «Desde Rejilla» está detrás del arco
       y aquí estorba: de serie se aparta a (560, 760)) · o.items, o.color, o.fx, o.gris (.9). Después: postFx(t, TONO_DN.arco).
   · foliosDN(t, t0, o). LA LLUVIA DE FOLIOS EN BLANCO sobre la plaza, en el mundo: folios A4 que planean (se mecen, giran, se ladean y
       brillan según les dé la luz) y se quedan en el suelo. Dentro de los items: foliosDN(t, t0, { put_ }) (cada folio en su z: delante y
       detrás de la gente); sin put_, se pinta todo en el acto, por delante. o.n (170) · o.dur (8 s: en cuánto tiempo empiezan a caer todos) ·
       o.x0, o.x1 (de serie, lo que se ve a la z de cada folio) · o.z0, o.z1 (260…1800) · o.alto ([h0, h1]: de dónde salen; de serie, de lo alto del
       encuadre: con la cámara quieta. SI LA CÁMARA SE MUEVE mientras caen, pasa o.x0/o.x1 y o.alto, o los folios se correrán con ella) · o.k (1.25:
       el tamaño) · o.suelo: false (no se quedan en el suelo) · o.a.
   · SITIOS_DN.cam: las cámaras probadas (argumentos de cEnc: cEnc(...SITIOS_DN.cam.fuente)); SITIOS_DN.enc(nombre) → la cámara.
     TONO_DN.plaza | .tejado | .siete | .arco → { tone, vig } para postFx (la plaza: tonoPlazaMQ(10), de «Panorama para mordisquear»).
   ===================================================================== */
const TONO_DN = { tejado: { tone: [220, 224, 232], vig: .58 }, siete: { tone: [232, 234, 240], vig: .6 }, arco: { tone: [222, 224, 232], vig: .55 },
  get plaza() { return typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(10) : { tone: [255, 250, 240], vig: .38 }; } };

/* ===================================================================== AYUDAS ===================================================================== */
const sitNDN = (v, d) => Number.isFinite(v) ? v : d;
/* el gris de Rejilla (grisMT, de «Sin tiempo para marchitarse») */
function sitGrisDN(a) { if (a <= .01) return; if (typeof grisMT === 'function') return grisMT(a); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* la pasada de color: lo del decorado (antes) y lo de la escena (o.color). Su put_ pinta en el acto */
function sitColorDN(t, o, antes) { const put_ = (z, f) => { const fn = typeof z === 'function' ? z : f; ctx.save(); fn(); ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }; if (antes) put_(0, antes); if (o.color) o.color(put_, t); }
/* inversa de la curva suave sm (0…1 → 0…1) */
function sitInvSmDN(v) { v = clamp(v); let a = 0, b = 1; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (sm(m) < v) a = m; else b = m; } return (a + b) / 2; }
/* la x de mundo que cae en el borde de la pantalla a la profundidad z (lado −1 izquierda, 1 derecha) */
const sitBordeXDN = (z, lado) => CAM.x + (lado * SW / 2 - CAM.tx) / PS(z);
/* un trazo en el mundo (pts: [x, h, z]); salta los puntos detrás de la cámara */
function sitTrazoDN(pts, col, wcm, minPx = 1) { ctx.beginPath(); let on = false, zs = 0, n = 0; for (const p of pts) { if (p[2] - CAM.z < 30) { on = false; continue; } const q = PJ(p[0], -p[1], p[2]); if (on) ctx.lineTo(q[0], q[1]); else { ctx.moveTo(q[0], q[1]); on = true; } zs += p[2]; n++; }
  if (!n) return; ctx.strokeStyle = col; ctx.lineWidth = Math.max(minPx / U, wcm * PS(zs / n)); ctx.stroke(); }

/* ===================================================================== LA LUZ DEL ESCÁNER EN EL CIELO DE ALMAGRE ===================================================================== */
function hazCieloDN(t, u, o = {}) {
  const zR = o.zRef ?? 1000, sR = PS(zR), w = o.ancho ?? 260, dir = (o.dir ?? 1) < 0 ? -1 : 1, A = clamp(sitNDN(o.a, 1));
  const x0 = o.x0 ?? sitBordeXDN(zR, -1) - w * 1.6, x1 = o.x1 ?? sitBordeXDN(zR, 1) + w * 1.6, X = dir > 0 ? lerp(x0, x1, clamp(u)) : lerp(x1, x0, clamp(u));
  const jit = (hsh(Math.floor(t * 30), 7) - .5) * .9 / U, cx = (X - CAM.x) * sR + CAM.tx + jit, hw = w / 2 * sR, Y0 = -520, Y1 = 520;
  const R = { x: X, sx: toPx([cx, 0])[0] / W, ancho: w, pasa: (x, z) => (((x - CAM.x) * PS(z) + CAM.tx) - cx) / (2 * hw) * dir };
  if (A < .01 || cx + hw * 6 < -SW / 2 - 20 || cx - hw * 6 > SW / 2 + 20) return R;
  /* la banda: un trapecio (algo más ancha abajo, más cerca de la cámara) */
  const tra = (k, dx = 0) => { ctx.beginPath(); ctx.moveTo(cx + dx - hw * k * .82, Y0); ctx.lineTo(cx + dx + hw * k * .82, Y0); ctx.lineTo(cx + dx + hw * k * 1.3, Y1); ctx.lineTo(cx + dx - hw * k * 1.3, Y1); ctx.closePath(); };
  const fl = (.9 + .1 * hsh(Math.floor(t * 48), 3)) * (.94 + .06 * Math.sin(t * 113));
  /* EL GRIS: en la banda, entero; detrás, una estela que se apaga (por tramos) */
  { const g = clamp(sitNDN(o.gris, .95)) * A, est = o.estela ?? 1.8; ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)';
    ctx.globalAlpha = g; tra(1.12); ctx.fill();
    const n = 5; for (let i = 0; i < n; i++) { const a0 = (i + .5) / n, off = -dir * (hw * 1.1 + a0 * est * 2 * hw); ctx.globalAlpha = g * .7 * (1 - a0); tra(est / n * 1.05, off); ctx.fill(); }
    ctx.restore(); }
  /* LA LUZ (aditiva): el halo verdoso, el cuerpo blanco con el borde verde, el núcleo y los dos filos */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  { const gr = ctx.createLinearGradient(cx - hw * 3.2, 0, cx + hw * 3.2, 0); gr.addColorStop(0, 'rgba(120,255,170,0)'); gr.addColorStop(.5, `rgba(150,255,190,${.12 * A * fl})`); gr.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = gr; tra(2.6); ctx.fill(); }
  { const gr = ctx.createLinearGradient(cx - hw * 1.3, 0, cx + hw * 1.3, 0), a = .24 * A * fl; gr.addColorStop(0, 'rgba(120,255,170,0)'); gr.addColorStop(.1, `rgba(140,255,180,${a * .9})`); gr.addColorStop(.28, `rgba(225,255,236,${a * .7})`); gr.addColorStop(.5, `rgba(255,255,248,${a})`);
    gr.addColorStop(.72, `rgba(225,255,236,${a * .7})`); gr.addColorStop(.9, `rgba(140,255,180,${a * .9})`); gr.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = gr; tra(1); ctx.fill(); }
  ctx.fillStyle = `rgba(255,255,255,${.2 * A * fl})`; tra(.16); ctx.fill();
  ctx.strokeStyle = `rgba(170,255,200,${.5 * A * fl})`; ctx.lineWidth = Math.max(1 / U, hw * .05); for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + sg * hw * .82 * .92, Y0); ctx.lineTo(cx + sg * hw * 1.3 * .92, Y1); ctx.stroke(); }
  /* el zumbido: rayas de barrido que bajan deprisa por la banda (y una más gruesa, despacio) */
  ctx.save(); tra(1); ctx.clip(); for (let i = 0; i < 26; i++) { const y = ((i * 41 + t * (700 + hsh(i, 4) * 500)) % 1040) - 520, al = .06 + .08 * hsh(i + Math.floor(t * 20), 5); ctx.fillStyle = `rgba(230,255,240,${al * A})`; ctx.fillRect(cx - hw * 1.4, y, hw * 2.8, Math.max(1 / U, 1.4)); }
  { const y = ((t * 160) % 1200) - 600; ctx.fillStyle = `rgba(200,255,220,${.14 * A})`; ctx.fillRect(cx - hw * 1.4, y, hw * 2.8, 18); } ctx.restore();
  ctx.restore(); T0();
  /* un velo blanco normal (de día, lo aditivo sobre el cielo claro apenas se nota) */
  ctx.save(); ctx.fillStyle = `rgba(250,255,250,${.05 * A})`; tra(.9); ctx.fill(); ctx.restore(); T0();
  return R; }

/* ===================================================================== LA FUENTE A TOPE ===================================================================== */
const SIT_FU_DN = { COL: 170, LLAVE: [-300, 74, 988] };
function fuenteTopeDN(t, a, b, c) {
  let put_, x, z, o; if (typeof a === 'function') { put_ = a; o = b || {}; x = o.x ?? PZ.FU.x; z = o.z ?? PZ.FU.z; } else { x = sitNDN(a, PZ.FU.x); z = sitNDN(b, PZ.FU.z); o = c || {}; put_ = o.put_ || o.put || null; }
  const L = put_ ? null : []; if (!put_) put_ = (zz, f) => L.push([zz, f]);
  const t0 = o.abre ?? -1e6, e = t - t0, F = clamp(sitNDN(o.fuerza, 1)), llave = clamp(e / 1.0), kOn = sm((e - .5) / 1.1), kOff = o.corta != null ? 1 - sm((t - o.corta) / 1.4) : 1, k = F * kOn * kOff;
  const Rmax = (o.radio ?? 1900) * F, Rw = e > 0 ? Rmax * sm((e - 1.5) / 2.6) : 0, Hc = SIT_FU_DN.COL + 680 * k + Math.sin(t * 7) * 14 * k, N = o.chorros ?? 20;
  const R = { llave: SIT_FU_DN.LLAVE.slice(), chorro: [x, Hc, z], radio: Rw, k, mojaEn: (px, pz) => { const d = Math.hypot(px - x, (pz - z) / .85); if (d > Rmax || F <= 0) return Infinity; return t0 + 1.5 + 2.6 * sitInvSmDN(d / Math.max(1, Rmax)); } };
  if (o.placa !== false && typeof fuenteNuevaCB === 'function' && x === PZ.FU.x && z === PZ.FU.z) fuenteNuevaCB(t, put_, { llave: llave * kOff });
  const hayAgua = e > 0 && (k > .01 || Rw > 1);
  /* EL SUELO MOJADO: el adoquín oscuro, el brillo y los charcos que crecen (antes que todo lo que está de pie) */
  if (Rw > 1) put_(PZ.ZA + .6, () => {
    const zc = PZ.ZA - 4, circ = (rx, rz, n = 40) => { const P = []; for (let i = 0; i < n; i++) { const an = i / n * TAU; P.push([x + Math.cos(an) * rx, -.4, Math.min(zc, z + Math.sin(an) * rz)]); } return P; };
    for (const [kk, al] of [[1, .1], [.82, .08], [.6, .07]]) { const P = poly3(circ(Rw * kk, Rw * kk * .85)); if (P) { ctx.fillStyle = `rgba(30,44,72,${al})`; ctx.fill(P); } }
    /* el brillo: el cielo y las fachadas reflejados en el adoquín mojado, unas manchas alargadas que tiemblan */
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 26; j++) { const px = x + (hsh(j, 61) - .5) * 3400, pz = 300 + hsh(j, 62) * 1450, d = Math.hypot(px - x, (pz - z) / .85); if (d > Rw || pz - CAM.z < 40 || Math.hypot(px - x, (pz - z)) < PZ.FU.r + 40) continue;
      const s = PS(pz), p = PJ(px, 0, pz), q = clamp((Rw - d) / 500), r = (40 + hsh(j, 63) * 70) * s, al = .05 * q * (.8 + .2 * Math.sin(t * 3 + j)); ctx.fillStyle = `rgba(230,240,255,${al})`;
      ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .55, r * .14, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .3, r * .07, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    /* los charcos: crecen desde que llega el agua, reflejan el cielo y les caen gotas (anillos) */
    for (let j = 0; j < 46; j++) { const px = x + (hsh(j, 71) - .5) * 3600, pz = 240 + hsh(j, 72) * 1520, d = Math.hypot(px - x, (pz - z) / .85); if (d > Rw || pz - CAM.z < 40 || pz > zc - 20) continue; if (Math.hypot(px - x, pz - z) < PZ.FU.r + 50) continue;
      const g = sm(clamp((Rw - d) / 700)), rx = (22 + hsh(j, 73) * 64) * g, rz = rx * (.55 + hsh(j, 74) * .25); if (rx < 3) continue; const s = PS(pz), Pc = []; for (let i = 0; i < 18; i++) { const an = i / 18 * TAU, wob = 1 + .16 * Math.sin(an * 3 + j) + .1 * Math.sin(an * 5 + j * 2); Pc.push([px + Math.cos(an) * rx * wob, -.5, pz + Math.sin(an) * rz * wob]); }
      const P = poly3(Pc); if (!P) continue; ctx.fillStyle = 'rgba(40,52,72,.3)'; ctx.fill(P); ctx.save(); ctx.clip(P); const c0 = PJ(px, 0, pz - rz), c1 = PJ(px, 0, pz + rz), gr = ctx.createLinearGradient(0, c1[1], 0, c0[1]); gr.addColorStop(0, 'rgba(176,198,226,.55)'); gr.addColorStop(.6, 'rgba(214,228,246,.5)'); gr.addColorStop(1, 'rgba(248,250,255,.6)'); ctx.fillStyle = gr; ctx.fill(P);
      if (hayAgua) { ctx.lineWidth = Math.max(1 / U, .9 * s); for (let r_ = 0; r_ < 2; r_++) { const uu = ((t * (1.3 + hsh(j, 75) * .8) + hsh(j, 76 + r_) + r_ * .5) % 1), cyc = Math.floor(t * (1.3 + hsh(j, 75) * .8) + hsh(j, 76 + r_) + r_ * .5), qx = px + (hsh(j + cyc, 77) - .5) * rx * 1.2, qz = pz + (hsh(j + cyc, 78) - .5) * rz, q = PJ(qx, -.6, qz);
        ctx.strokeStyle = `rgba(255,255,255,${.55 * (1 - uu) * k})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], (2 + uu * 16) * s, (.7 + uu * 5) * s, 0, 0, TAU); ctx.stroke(); } }
      ctx.restore(); ctx.strokeStyle = 'rgba(60,70,86,.35)'; ctx.lineWidth = Math.max(.7 / U, 1 * s); ctx.stroke(P); } });
  if (!hayAgua || k <= .01) { if (L) { L.sort((p, q) => q[0] - p[0]); for (const [, f] of L) { ctx.save(); f(); ctx.restore(); T0(); } } return R; }
  /* LA COLUMNA: de la taza (170) hasta 8 m, con el borde que ondea; arriba se abre */
  put_(z - .3, () => { if (z - CAM.z < 40) return; const P = []; for (let i = 0; i <= 18; i++) { const u_ = i / 18, h = lerp(SIT_FU_DN.COL, Hc, u_), wob = Math.sin(u_ * 9 - t * 20) * 7 * u_ + Math.sin(u_ * 21 + t * 29) * 3 * u_; P.push([x + wob, h, z]); }
    ctx.save(); ctx.lineCap = 'round'; sitTrazoDN(P, `rgba(214,234,255,${.32 * k})`, 34 * (.5 + .5 * k), 2); sitTrazoDN(P, `rgba(236,246,255,${.7 * k})`, 17, 1.5); sitTrazoDN(P, `rgba(255,255,255,${.9 * k})`, 6, 1);
    /* la corona de espuma arriba y lo que salpica en la taza */
    for (let i = 0; i < 14; i++) { const uu = (t * 1.7 + hsh(i, 81)) % 1, an = hsh(i, 82) * TAU, rr = uu * 90, p = PJ(x + Math.cos(an) * rr, -(Hc + 30 * Math.sin(uu * PI) - 10 * uu), z + Math.sin(an) * rr * .6), s = PS(z); ctx.fillStyle = `rgba(250,252,255,${.85 * k * (1 - uu * .7)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (5 + hsh(i, 83) * 7) * s, 0, TAU); ctx.fill(); }
    ctx.restore(); });
  /* EL ABANICO: cada chorro sale de lo alto, sube un poco, cae lejos y se deshace en gotas y en una cortina donde da */
  const sF = clamp((e - .7) / 1.1);
  for (let i = 0; i < N; i++) {
    const az = i / N * TAU + (hsh(i, 1) - .5) * .25 + .05 * Math.sin(t * 1.3 + i), Ri = Rmax * (.4 + .5 * hsh(i, 2)) * (.6 + .4 * k), hA = 110 + 170 * hsh(i, 3), ca = Math.cos(az), sa = Math.sin(az) * .85;
    const at = s_ => { const r = Ri * s_; return [x + ca * r, Hc + 4 * hA * s_ * (1 - s_) - Hc * s_ * s_, z + sa * r]; };
    const tramo = (s0, s1, fin) => { if (s1 <= s0) return; const P = []; for (let j = 0; j <= 9; j++) P.push(at(lerp(s0, s1, j / 9))); const zm = P.reduce((m, p) => m + p[2], 0) / P.length;
      put_(zm, () => { ctx.save(); ctx.lineCap = 'round'; const g = fin ? .75 : 1; sitTrazoDN(P, `rgba(214,234,255,${.22 * k * g})`, fin ? 34 : 18, 1.6); sitTrazoDN(P, `rgba(236,246,255,${.6 * k * g})`, fin ? 13 : 8, 1.2); sitTrazoDN(P, `rgba(255,255,255,${.85 * k * g})`, 2.6, .8); ctx.restore(); }); };
    tramo(0, Math.min(sF, .38), false); tramo(.38, Math.min(sF, .78), true);
    if (sF < .5) continue;
    /* las gotas en que se rompe al caer (bajan por su curva, abriéndose) */
    { const P = at(.85); put_(P[2], () => { ctx.save(); for (let j = 0; j < 12; j++) { const sd = .5 + .5 * ((t * 1.25 + hsh(i * 17 + j, 4)) % 1); if (sd > sF) continue; const q0 = at(sd), lat = (hsh(i * 17 + j, 5) - .5) * sd * 160, v = (hsh(i * 17 + j, 6) - .5) * sd * 50, p3 = [q0[0] - sa * lat, q0[1] + v, q0[2] + ca * lat * .85]; if (p3[2] - CAM.z < 30 || p3[1] < 0) continue;
        const s = PS(p3[2]), p = PJ(p3[0], -p3[1], p3[2]), r = Math.max(.8 / U, (2 + hsh(i + j, 7) * 2.6) * s); ctx.fillStyle = `rgba(236,246,255,${.85 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .8, r * 1.5, 0, 0, TAU); ctx.fill(); } ctx.restore(); }); }
    /* la cortina donde da: hilos que caen de 3 m al suelo y la salpicadura */
    if (sF >= 1) { const G = at(1), zg = G[2]; if (zg - CAM.z < 40 || zg > PZ.ZA - 10) continue; put_(zg, () => { const s = PS(zg); ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1 / U, 1.6 * s);
      for (let j = 0; j < 9; j++) { const lx = G[0] + (hsh(i * 9 + j, 11) - .5) * 160, lz = zg + (hsh(i * 9 + j, 12) - .5) * 60, uu = (t * 1.6 + hsh(i * 9 + j, 13)) % 1, h0 = 320 * (1 - uu), h1 = Math.max(0, h0 - 70), p = PJ(lx, -h0, lz), q = PJ(lx, -h1, lz); ctx.strokeStyle = `rgba(226,240,255,${.5 * k})`; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      for (let j = 0; j < 7; j++) { const uu = (t * 2.2 + hsh(i * 7 + j, 14)) % 1, cyc = Math.floor(t * 2.2 + hsh(i * 7 + j, 14)), dx = (hsh(i + cyc * 3, 15) - .5) * 150, e2 = uu * .4, hy = (60 + hsh(i + j, 16) * 80) * e2 - 490 * e2 * e2; if (hy < 0) continue; const p = PJ(G[0] + dx + (hsh(j, 17) - .5) * 60 * uu, -hy, zg), r = Math.max(.8 / U, 2.2 * s); ctx.fillStyle = `rgba(240,248,255,${.8 * k})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
      { const p = PJ(G[0], 0, zg), uu = (t * 1.8 + hsh(i, 18)) % 1; ctx.strokeStyle = `rgba(240,248,255,${.6 * (1 - uu) * k})`; ctx.lineWidth = Math.max(1 / U, 1.2 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (20 + uu * 70) * s, (6 + uu * 20) * s, 0, 0, TAU); ctx.stroke(); }
      ctx.restore(); }); }
  }
  /* LA LLUVIA QUE CAE EN TODA LA PLAZA: tres franjas de profundidad (delante y detrás de la gente) */
  const Rll = Math.max(Rw, Rmax * clamp((e - 1.2) / 1.6) * .7);
  if (Rll > 50) for (const [za, zb] of [[180, 700], [700, 1200], [1200, PZ.ZA - 10]]) put_((za + zb) / 2 + .25, () => { const zm = Math.max((za + zb) / 2, CAM.z + 60), sm_ = PS(zm), D_ = new Path2D(), Sp = new Path2D();
    for (let i = 0; i < 80; i++) { const h = j => hsh(i + za, j), zz = za + h(1) * (zb - za); if (zz - CAM.z < 30) continue; const xx = x + (h(2) - .5) * 2 * Rll * 1.1; if (Math.hypot(xx - x, (zz - z) / .85) > Rll) continue;
      const per = .55 + h(4) * .35, uu = ((t + h(5) * per) % per) / per, y = lerp(900 + h(6) * 400, 0, uu), s = PS(zz), p = PJ(xx, -y, zz), q = PJ(xx - 4, -y - 46, zz); D_.moveTo(q[0], q[1]); D_.lineTo(p[0], p[1]);
      if (uu > .9) { const g = PJ(xx, 0, zz), kk = (uu - .9) * 10, rx = (3 + kk * 12) * s; Sp.moveTo(g[0] + rx, g[1]); Sp.ellipse(g[0], g[1], rx, (1 + kk * 4) * s, 0, 0, TAU); } }
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(222,238,255,${.55 * k})`; ctx.lineWidth = Math.max(.8 / U, 1.6 * sm_); ctx.stroke(D_); ctx.strokeStyle = `rgba(236,246,255,${.4 * k})`; ctx.lineWidth = Math.max(.7 / U, 1 * sm_); ctx.stroke(Sp); ctx.restore(); });
  /* la neblina de agua al pie del pilón */
  put_(z - PZ.FU.r - 2, () => { if (z - PZ.FU.r - CAM.z < 40) return; const s = PS(z - PZ.FU.r), p = PJ(x, -60, z - PZ.FU.r), r = 330 * s, gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, `rgba(236,244,255,${.22 * k})`); gr.addColorStop(1, 'rgba(236,244,255,0)'); ctx.save(); ctx.fillStyle = gr; ctx.translate(p[0], p[1]); ctx.scale(1.4, .5); ctx.translate(-p[0], -p[1]); ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); });
  if (L) { L.sort((p, q) => q[0] - p[0]); for (const [, f] of L) { ctx.save(); f(); ctx.restore(); T0(); } }
  return R; }

/* ===================================================================== EL TEJADO DE REJILLA ===================================================================== */
/* los charcos del tejado (con la lluvia, anillos) y la caseta de la escalera, de donde salen Ramiro y la Copia */
const SIT_TJ_DN = { CHARCOS: [[-640, 860, 70], [-60, 1080, 90], [460, 690, 60], [760, 1040, 80], [-300, 1190, 60], [120, 560, 44]], CASETA: { x0: -1000, x1: -820, z0: 640, z1: 760, h: 230, px0: -940, px1: -880, ph: 190 } };
function sitCasetaDN(t, abre) { const C = SIT_TJ_DN.CASETA, d = clamp(abre ?? 0); if (C.z0 - CAM.z < 20) return; sombraContacto(C.x0, C.x1, C.z0, C.z1, { r: 18, a: .4 });
  box3({ x0: C.x0, x1: C.x1, y0: -C.h, y1: 0, z0: C.z0, z1: C.z1 }, { front: [132, 134, 142], top: [104, 106, 114], right: [112, 114, 122], left: [112, 114, 122] });
  box3({ x0: C.x0 - 6, x1: C.x1 + 6, y0: -C.h - 8, y1: -C.h, z0: C.z0 - 6, z1: C.z1 + 4 }, { front: [150, 152, 158], top: [170, 172, 178], right: [128, 130, 136], left: [128, 130, 136] });
  const a = PJ(C.px0, -C.ph, C.z0 - .5), b = PJ(C.px1, 0, C.z0 - .5), s = PS(C.z0); ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(a[0] - 3 * s, a[1] - 3 * s, b[0] - a[0] + 6 * s, b[1] - a[1] + 3 * s);
  ctx.fillStyle = cssc(mixc([34, 36, 42], [214, 200, 170], d)); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  if (d < .98) { const w = (b[0] - a[0]) * (1 - d); ctx.fillStyle = 'rgb(96,100,110)'; ctx.fillRect(a[0], a[1], w, b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(a[0], a[1], w, 2 * s); ctx.fillStyle = 'rgb(200,200,196)'; ctx.fillRect(a[0] + w - 9 * s, a[1] + (b[1] - a[1]) * .52, 5 * s, 3 * s); }
  const l = PJ((C.px0 + C.px1) / 2, -C.ph - 14, C.z0 - .5); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(3, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ESCALERA · PLANTA 100', l[0], l[1]); }
function sitCharcosTjDN(t, ll) { for (const [cx, cz, r0] of SIT_TJ_DN.CHARCOS) { if (cz - CAM.z < 40) continue; const s = PS(cz), Pc = []; for (let i = 0; i < 16; i++) { const an = i / 16 * TAU, wob = 1 + .18 * Math.sin(an * 3 + cx) + .08 * Math.sin(an * 5 + cz); Pc.push([cx + Math.cos(an) * r0 * wob, -.4, cz + Math.sin(an) * r0 * .55 * wob]); }
  const P = poly3(Pc); if (!P) continue; ctx.fillStyle = 'rgba(52,56,70,.5)'; ctx.fill(P); ctx.save(); ctx.clip(P); const c0 = PJ(cx, 0, cz - r0 * .55), c1 = PJ(cx, 0, cz + r0 * .55), gr = ctx.createLinearGradient(0, c1[1], 0, c0[1]); gr.addColorStop(0, 'rgba(150,156,170,.5)'); gr.addColorStop(1, 'rgba(206,210,220,.55)'); ctx.fillStyle = gr; ctx.fill(P);
    if (ll > .02) { ctx.lineWidth = Math.max(1 / U, .8 * s); for (let r_ = 0; r_ < 3; r_++) { const ph = t * (1.4 + r_ * .3) + hsh(cx, r_), uu = ph % 1, cyc = Math.floor(ph), q = PJ(cx + (hsh(cx + cyc, r_ + 3) - .5) * r0, -.5, cz + (hsh(cz + cyc, r_ + 5) - .5) * r0 * .4); ctx.strokeStyle = `rgba(236,240,248,${.6 * (1 - uu) * clamp(ll)})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], (2 + uu * 12) * s, (.7 + uu * 4) * s, 0, 0, TAU); ctx.stroke(); } }
    ctx.restore(); } }
/* la barra de luz que recorre el cabezal (el chuc-chuc: una pasada cada `per` segundos) */
function sitBarridoEscDN(t, per, k, jam) { if (k < .02 || jam) return; const E = TJ.ESC, z = E.z - 71.5; if (z - CAM.z < 30) return; const u = ((t / per) % 1 + 1) % 1, ida = u < .5 ? u * 2 : 2 - u * 2, xg = E.x - 200 + 400 * sm(ida), s = PS(z);
  const a = PJ(xg - 34, -300, z), b = PJ(xg + 34, -300, z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createLinearGradient(a[0], 0, b[0], 0); gr.addColorStop(0, 'rgba(160,255,200,0)'); gr.addColorStop(.5, `rgba(240,255,246,${.95 * k})`); gr.addColorStop(1, 'rgba(160,255,200,0)'); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1] - 5 * s, b[0] - a[0], 10 * s);
  /* la luz que derrama hacia abajo, delante del cabezal */
  const c = PJ(xg, -300, z), r = 90 * s, g2 = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); g2.addColorStop(0, `rgba(200,255,220,${.3 * k})`); g2.addColorStop(1, 'rgba(200,255,220,0)'); ctx.fillStyle = g2; ctx.fillRect(c[0] - r, c[1] - r * .3, 2 * r, r * 1.3); ctx.restore(); }
/* ¡PFFFT!: la nube de tóner que sale del cabezal (4 s) */
function sitHumoTonerDN(t, t0) { const e = t - t0; if (e < 0 || e > 5) return; const E = TJ.ESC, z = E.z - 74; if (z - CAM.z < 30) return; const s = PS(z);
  for (let i = 0; i < 18; i++) { const an = -PI / 2 + (hsh(i, 21) - .5) * 2.6, sp = 160 + hsh(i, 22) * 260, ee = Math.min(e, 2.4), d = sp * (1 - Math.exp(-ee * 1.8)) / 1.8, px = E.x + Math.cos(an) * d * 1.3 + (hsh(i, 23) - .5) * 200, py = 330 - Math.sin(an) * d + e * 40, r = (24 + d * .35 + e * 18) * s, al = .62 * clamp(1 - e / 5) * clamp(e / .08);
    const p = PJ(px, -py, z - i * .1), c = hsh(i, 24) < .5 ? [58, 58, 64] : [96, 96, 102], gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, cssc(c, al)); gr.addColorStop(.6, cssc(c, al * .7)); gr.addColorStop(1, cssc(c, 0)); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); } }
/* la pantalla de la consola, otra vez y en color (después del gris): solo la pantalla y su texto */
function sitPantallaConsolaDN(t, prog, jam) { const C = TJ.CON, z = C.z; if (z - CAM.z < 20) return; const a = PJ(C.x - 66, -150, z + 10), b = PJ(C.x + 66, -84, z + 10), s = PS(z);
  ctx.fillStyle = jam ? 'rgb(30,12,14)' : 'rgb(12,22,18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = jam ? (Math.floor(t * 4) % 2 ? 'rgb(255,80,80)' : 'rgb(130,34,34)') : 'rgb(120,255,170)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(jam ? 'ATASCO DE PAPEL' : 'COPIANDO ALMAGRE', (a[0] + b[0]) / 2, a[1] + 14 * s); ctx.fillText(jam ? 'BANDEJA 2' : Math.floor(prog * 100) + ' %', (a[0] + b[0]) / 2, a[1] + 28 * s);
  ctx.strokeStyle = jam ? 'rgb(255,90,90)' : 'rgb(120,255,170)'; ctx.lineWidth = Math.max(1 / U, s); ctx.strokeRect(a[0] + 8 * s, b[1] - 18 * s, b[0] - a[0] - 16 * s, 8 * s); ctx.fillRect(a[0] + 9 * s, b[1] - 17 * s, (b[0] - a[0] - 18 * s) * prog, 6 * s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = jam ? 'rgba(255,60,60,.08)' : 'rgba(120,255,170,.07)'; ctx.fillRect(a[0] - 6 * s, a[1] - 6 * s, b[0] - a[0] + 12 * s, b[1] - a[1] + 12 * s); ctx.restore(); }
function tejadoDN(t, o = {}) {
  const at = o.atasco, pf = at != null ? at + (o.pfff ?? .6) : null, parado = at != null && t >= at, jam = pf != null && t >= pf, ll = clamp(sitNDN(o.lluvia, .8), 0, 1.5);
  const pct = parado ? 99 : clamp(sitNDN(o.pct, 64), 0, 100), pw = clamp(sitNDN(o.power, 1)), C = SIT_TJ_DN.CASETA, E = TJ.ESC;
  const R = { escaner: [E.x, 0, E.z], barra: [E.x, 300, E.z - 71], consola: [TJ.CON.x, 80, TJ.CON.z], pantalla: [TJ.CON.x, 117, TJ.CON.z + 10], puerta: [(C.px0 + C.px1) / 2, 0, C.z0 - 20],
    reserva: [-268, 0, 628], copia: [-120, 0, 600], ramiro: [-540, 0, 590], pct, pfff: pf, jam };
  const sh = parado ? Math.exp(-(t - at) * 1.6) : 0;
  if (!DRX.tjFloor && typeof tejadoPaint === 'function') tejadoPaint();
  drawTejado(t, { dawn: o.dawn ?? .82, esc: { power: pw, jam, recoil: jam ? Math.max(sh, .25 * Math.exp(-(t - pf) * .8)) : sh * .6 }, haz: jam ? 0 : clamp(sitNDN(o.haz, 1)) * pw * (parado ? 1 - seg(t, at, pf) : 1), mirror: o.mirror, prog: pct / 100, jam,
    items: (put_, tt) => {
      /* el cielo cubierto de Rejilla: un velo sobre el cielo, el sol, las colinas y las torres de lejos (va lo primero de la lista: no toca el suelo) */
      put_(99999, () => { const hz = PJ(0, 0, 30000)[1]; if (hz < -520) return; const gr = ctx.createLinearGradient(0, -520, 0, hz); gr.addColorStop(0, 'rgba(132,138,150,.82)'); gr.addColorStop(.7, 'rgba(168,172,182,.62)'); gr.addColorStop(1, 'rgba(190,192,198,.5)'); ctx.fillStyle = gr; ctx.fillRect(-SW / 2 - 4, -520, SW + 8, hz + 520 + 1); });
      put_(TJ.ZE - 1, () => sitCharcosTjDN(t, ll));
      if (o.caseta !== false) put_(C.z0 + 60, () => sitCasetaDN(t, o.puerta));
      put_(E.z + 59.5, () => sitBarridoEscDN(t, o.ritmo ?? .9, pw * (parado ? 0 : 1), jam));
      if (pf != null) put_(E.z - 74, () => sitHumoTonerDN(t, pf));
      if (o.items) o.items(put_, tt);
    }, fx: o.fx });
  sitGrisDN(sitNDN(o.gris, .9));
  /* en color, después del gris: la pantalla de la consola, la barra del escáner (o roja, atascada) y la luz de la antena */
  sitColorDN(t, o, () => {
    if (o.pantallaColor !== false) sitPantallaConsolaDN(t, pct / 100, jam);
    if (E.z - 71 - CAM.z > 30 && pw > .05) { const a = PJ(E.x - 210, -300, E.z - 71), b = PJ(E.x + 210, -300, E.z - 71), s = PS(E.z); ctx.fillStyle = jam ? 'rgba(230,60,56,.9)' : `rgba(200,255,224,${.55 + .1 * Math.sin(t * 31)})`; ctx.fillRect(a[0], a[1] - 4 * s, b[0] - a[0], 8 * s); }
    if ((t % 1.6) < .8 && 1250 - CAM.z > 30) { const p = PJ(-900, -700, 1250), s = PS(1250); ctx.fillStyle = 'rgb(255,70,56)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); }
  });
  if (ll > .02 && typeof lluviaTN === 'function') lluviaTN(t, ll, { viento: .16, a: .7 });
  if (pf != null && t > pf && typeof folios === 'function' && typeof burstAt === 'function') folios(t, pf, { n: 46, burst: burstAt(E.x, 330, E.z - 72), dur: 3.4, spread: .5 });
  return R; }
/* en pantalla, después de postFx: el ¡PFFFT! del atasco */
function tejadoPostDN(t, o = {}) { if (o.atasco == null || typeof bigWord !== 'function') return; const pf = o.atasco + (o.pfff ?? .6); bigWord('¡PFFFT!', t, pf, pf + 1.0, '#f3ead6', { y: .3, size: 44 }); }

/* ===================================================================== EL SIETE POR DENTRO ===================================================================== */
/* la lluvia en el cristal de las ventanillas (la pared z = BUS_MN.ZW, vidrio de h 67 a 164 entre montantes): gotas quietas, regueros que
   resbalan y rayas que corren hacia atrás con la marcha */
function sitLluviaCristalDN(t, k, vel) { if (k <= .02 || typeof BUS_MN === 'undefined') return; const B = BUS_MN, Z = B.ZW - .4, P = B.P; if (Z - CAM.z < 30) return; const s = PS(Z), xl = sitBordeXDN(Z, -1), xr = sitBordeXDN(Z, 1), k0 = Math.floor((xl + 125) / P), k1 = Math.floor((xr + 125) / P);
  for (let m = k0; m <= k1; m++) { const gx0 = m * P - 125 + 13, gx1 = (m + 1) * P - 125 - 13, a = PJ(gx0, -164, Z), b = PJ(gx1, -67, Z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    /* las rayas: el agua que el aire empuja hacia atrás (a la izquierda) */
    ctx.strokeStyle = `rgba(214,224,240,${.28 * k})`; ctx.lineWidth = Math.max(1 / U, .5 * s); ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < Math.round(26 * k); i++) { const h = j => hsh(i + m * 41, j), per = .5 + h(1) * .5, uu = ((t * (1 + .3 * vel) / per + h(2)) % 1), y = lerp(-160, -70, h(3)) + uu * 14, xx = lerp(gx1 + 20, gx0 - 30, uu), len = 10 + h(4) * 16; const p = PJ(xx, y, Z), q = PJ(xx + len, y - len * .18, Z); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); }
    ctx.stroke();
    /* las gotas pegadas: algunas resbalan con su reguero */
    for (let i = 0; i < Math.round(34 * k); i++) { const h = j => hsh(i + m * 57, j + 20), r = (.7 + h(1) * 1.5), baja = h(2) < .28, per = 2.2 + h(3) * 3, uu = baja ? ((t / per + h(4)) % 1) : 0, xx = lerp(gx0 + 3, gx1 - 3, h(5)) - uu * 10, yy = lerp(-160, -72, h(6)) + uu * 90; if (yy > -68) continue;
      const p = PJ(xx, yy, Z), rr = r * s; if (baja && uu > .02) { const q = PJ(xx + uu * 10 * .3, yy - uu * 90 * .5, Z); ctx.strokeStyle = 'rgba(200,214,236,.22)'; ctx.lineWidth = Math.max(.6 / U, rr * .7); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
      ctx.fillStyle = 'rgba(40,48,64,.3)'; ctx.beginPath(); ctx.ellipse(p[0] + rr * .2, p[1] + rr * .3, rr, rr * 1.15, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(214,226,246,.55)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], rr * .85, rr, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p[0] - rr * .45, p[1] - rr * .5, Math.max(.6 / U, rr * .4), Math.max(.6 / U, rr * .4)); }
    /* el vaho de abajo */
    { const g = ctx.createLinearGradient(0, PJ(0, -92, Z)[1], 0, b[1]); g.addColorStop(0, 'rgba(180,190,210,0)'); g.addColorStop(1, `rgba(180,190,210,${.22 * k})`); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    ctx.restore(); } }
function sieteDN(t, o = {}) { const B = typeof BUS_MN !== 'undefined' ? BUS_MN : null;
  if (!B || typeof drawBusMN !== 'function') { fill('#2a2e38'); return { ventanilla: [0, 38, 460], pasillo: [-103, 38, 384], bote: 0 }; }
  const vel = sitNDN(o.vel, 1.2), bote = busBoteMN(t) * Math.min(1, Math.abs(vel)), V = B.asiento(2, 'v'), A = B.asiento(2, 'p');
  const R = { ventanilla: [V[0], B.Y, V[1]], pasillo: [A[0], B.Y, A[1]], bote, fila: 2 };
  drawBusMN(t, { gris: clamp(sitNDN(o.paisaje, 1)), amanece: clamp(sitNDN(o.amanece, 1)), vel, luz: clamp(sitNDN(o.luz, .5)), cosas: o.cosas, fx: o.fx,
    items: (put_, tt) => { put_(B.ZW - .5, () => sitLluviaCristalDN(t, clamp(sitNDN(o.lluvia, 1), 0, 1.5), vel)); if (o.items) o.items(put_, tt); } });
  /* lo de fuera, gris y con lluvia: un velo frío sobre el cristal */
  const g = sitNDN(o.gris, 0); if (g > .01) { sitGrisDN(g); sitColorDN(t, o); } else if (o.color) sitColorDN(t, o);
  return R; }

/* ===================================================================== EL ARCO DEL VESTÍBULO ===================================================================== */
const SIT_ARCO_DN = { textos: ['EXPULSADO', 'EXPULSADA'], ranura: [560, 760] };
/* cuál de los pitidos está sonando (o el último, durante 1,3 s): { i, e } o null */
function sitPitaDN(t, L) { if (!L || !L.length) return null; let r = null; L.forEach((t0, i) => { const e = t - t0; if (e >= 0 && e < 1.3) r = { i, e }; }); return r; }
/* lo rojo del arco que pita: las luces de los postes, la cortina que parpadea y el letrero (todo en el plano del arco) */
function sitArcoRojoDN(t, P, txt) { const A = VE.ARCO, z = A.z, s = PS(z); if (z - 13 - CAM.z < 20) return; const on = Math.floor(P.e * 7) % 2 === 0 && P.e < 1.1, k = clamp(1 - P.e / 1.3);
  for (const x of [A.x - A.w / 2 - 14, A.x + A.w / 2]) for (let j = 0; j < 5; j++) { const l = PJ(x + 7, -A.h + 30 + j * 30, z - 12.3); ctx.fillStyle = on ? 'rgb(255,60,50)' : 'rgb(110,30,30)'; ctx.fillRect(l[0] - 1.8 * s, l[1] - 1.8 * s, 3.6 * s, 3.6 * s); }
  if (on) { const a = PJ(A.x - A.w / 2, -A.h, z), b = PJ(A.x + A.w / 2, 0, z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, `rgba(255,60,50,${.34 * k})`); gr.addColorStop(1, `rgba(255,60,50,${.12 * k})`); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
  const p = PJ(A.x, -A.h - 13, z - 13.2), q0 = PJ(A.x - A.w / 2 - 12, -A.h - 24, z - 13.2), q1 = PJ(A.x + A.w / 2 + 12, -A.h - 2, z - 13.2); ctx.fillStyle = 'rgb(40,14,16)'; ctx.fillRect(q0[0], q0[1], q1[0] - q0[0], q1[1] - q0[1]);
  ctx.fillStyle = on || P.e > 1.1 ? 'rgb(255,70,60)' : 'rgb(150,40,36)'; ctx.font = `700 ${Math.max(3, 11 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1]); }
function arcoDN(t, o = {}) { const A = VE.ARCO, P = sitPitaDN(t, o.pita), txts = o.textos || SIT_ARCO_DN.textos, S0 = VE.SLOT, rn = o.ranura === undefined ? SIT_ARCO_DN.ranura : o.ranura;
  const R = { arco: [A.x, 0, A.z], antes: [A.x, 0, A.z - 80], despues: [A.x, 0, A.z + 80], mostrador: [(VE.DESK.x0 + VE.DESK.x1) / 2, -VE.DESK.top, VE.DESK.z0], ascensor: [(VE.LIFT.x0 + VE.LIFT.x1) / 2, 0, VE.ZB - 20], pita: P };
  if (!DRX.veFloor && typeof vestibuloPaintDR === 'function') vestibuloPaintDR();
  VE.SLOT = rn ? { x: rn[0], z: rn[1] } : { x: 99999, z: S0.z };
  try { drawVestibuloDR(t, { lift: o.ascensor ?? 0, floor: o.planta ?? '0', arco: { scan: o.scan ?? 0 }, fx: o.fx, items: (put_, tt) => { if (o.items) o.items(put_, tt); } }); } finally { VE.SLOT = S0; }
  sitGrisDN(sitNDN(o.gris, .96));
  sitColorDN(t, o, P ? () => sitArcoRojoDN(t, P, txts[Math.min(P.i, txts.length - 1)] || '') : null);
  return R; }

/* ===================================================================== LA LLUVIA DE FOLIOS EN BLANCO ===================================================================== */
/* un folio en el mundo: centro (x, h, z), giro `yaw` (en el suelo), ladeo `ban` y cabeceo `pit` (radianes), medio ancho a y medio alto b (cm) */
function sitFolioDN(x, h, z, yaw, ban, pit, a, b, A) { if (z - CAM.z < 25) return; const cy = Math.cos(yaw), sy = Math.sin(yaw), cb = Math.cos(ban), sb = Math.sin(ban), cp = Math.cos(pit), sp = Math.sin(pit);
  /* ejes del folio: u a lo ancho (girado y ladeado), v a lo largo (girado y cabeceado); la normal mira arriba si está plano */
  const u = [cy * cb, sb, sy * cb], v = [-sy * cp, sp, cy * cp], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const C = (i, j) => [x + u[0] * a * i + v[0] * b * j, Math.max(.3, h + u[1] * a * i + v[1] * b * j), z + u[2] * a * i + v[2] * b * j];
  const P = poly3([C(-1, -1), C(1, -1), C(1, 1), C(-1, 1)].map(p => [p[0], -p[1], p[2]])); if (!P) return;
  const lum = clamp(.5 + .5 * Math.abs(n[1]) - .25 * n[0] * Math.sign(n[1] || 1)), col = mixc([158, 162, 170], [252, 251, 246], lum);
  ctx.fillStyle = cssc(col, A); ctx.fill(P); ctx.strokeStyle = `rgba(120,124,132,${.45 * A})`; ctx.lineWidth = Math.max(.5 / U, .5 * PS(z)); ctx.stroke(P); }
function foliosDN(t, t0, o = {}) { const e0 = t - t0; if (e0 < 0) return; const n = o.n ?? 170, dur = o.dur ?? 8, A = clamp(sitNDN(o.a, 1)), kk = o.k ?? 1.25, ha = 10.5 * kk, hb = 14.85 * kk;
  const z0 = o.z0 ?? Math.max(260, CAM.z + 160), z1 = o.z1 ?? 1800, al = o.alto || null, suelo = o.suelo !== false;
  /* de serie, cada folio sale de lo alto del encuadre a su profundidad y cae dentro de lo que se ve (con o.x0/o.x1 y o.alto, fijo en el mundo:
     úsalo si la cámara se mueve mientras caen) */
  const topeH = z => -(CAM.y + (-520 - CAM.ty) / PS(z));
  const L = o.put_ ? null : [], put_ = o.put_ || ((z, f) => L.push([z, f]));
  for (let i = 0; i < n; i++) { const h = j => hsh(i, j + 300), ts = t0 + h(1) * dur, e = t - ts; if (e < 0) continue;
    const zb = lerp(z0, z1, Math.pow(h(7), .8)), y0 = al ? lerp(al[0], al[1], h(2)) : Math.max(120, topeH(zb)) + 30 + h(2) * 260, vy = 85 + 50 * h(3), T = y0 / vy, w = 1.6 + h(4) * 1.4, ph = h(5) * TAU, sw = 40 + h(6) * 60;
    const xb = o.x0 != null && o.x1 != null ? lerp(o.x0, o.x1, h(8)) : lerp(sitBordeXDN(zb, -1) - 60, sitBordeXDN(zb, 1) + 60, h(8));
    const ee = Math.min(e, T), osc = Math.sin(w * ee + ph), y = Math.max(0, y0 - vy * ee - 14 * Math.abs(Math.cos(w * ee + ph))), xx = xb + sw * osc + (h(9) - .5) * 30 * ee, zz = zb + 22 * Math.sin(w * .5 * ee + ph);
    const enSuelo = e >= T; if (enSuelo && !suelo) continue; if (zz - CAM.z < 25) continue;
    const yaw = h(10) * TAU + (enSuelo ? 0 : .35 * ee), ban = enSuelo ? 0 : .95 * osc, pit = enSuelo ? 0 : .35 * Math.sin(w * 2 * ee + ph);
    const hh = enSuelo ? .35 + h(11) * .2 : y, zf = enSuelo ? zz + 8 : zz;
    put_(zf, () => { if (!enSuelo && y < 160) { const s = PS(zz), p = PJ(xx, 0, zz), r = (ha * 1.5) * s * (1 - y / 160) + 1 / U; ctx.fillStyle = `rgba(40,36,50,${.18 * (1 - y / 160) * A})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .32, 0, 0, TAU); ctx.fill(); }
      sitFolioDN(xx, hh, zz, yaw, ban, pit, ha, hb, A); }); }
  if (L) { L.sort((p, q) => q[0] - p[0]); for (const [, f] of L) { ctx.save(); f(); ctx.restore(); T0(); } } }

/* ===================================================================== LAS CÁMARAS PROBADAS ===================================================================== */
/* argumentos de cEnc (x, z, ps, yc, sy, cz, cy); probadas a 1280 × 720 con los personajes en los sitios de abajo (hojas dist/capturas/b_*.jpg) */
const SITIOS_DN = { cam: {
    /* LA PLAZA (plazaMQ, hora 10, puesto: true) */
    plaza: [0, 1000, .62, -420, 40, -900, -260], puesto: [-700, 700, 2.7, -62, 90, 150, -120], grupo: [-470, 700, 1.75, -62, 70, 80, -130],
    fuente: [0, 1000, .95, -250, 60, -500, -220], fuenteCerca: [-100, 760, 1.9, -150, 60, -100, -160], llave: [-330, 960, 3.2, -70, 60, 200, -120],
    /* EL BAR (barMQ): con Rosa y la Tetera dentro (las de BAR_MQ.cam no las cogen) */
    barRosa: [90, 900, 1.6, -140, 20, -500, -140],
    /* EL TEJADO (tejadoDN) */
    tejado: [-60, 760, 1.25, -200, 10, -350, -200], tejadoAncho: [-100, 800, .95, -170, 40, -500, -170], tejadoMedio: [-260, 640, 2.0, -80, 50, -100, -110],
    consola: [-330, 640, 4.4, -90, 40, 250, -110], escaner: [200, 900, 1.5, -280, 20, 0, -230], puerta: [-760, 640, 2.6, -110, 40, 100, -130],
    /* EL SIETE (sieteDN; las de busCamMN): la fila 2 entera, los dos, el trío, la ventanilla, Ramiro (ventanilla) y la Copia (pasillo) */
    siete: [15, 420, 2.9, -86, -10, -60, -140], sieteDos: [-106, 420, 5, -74, 30, -60, -125], sieteTrio: [-30, 420, 3.5, -80, 30, -60, -140],
    sieteVentana: [-24, 500, 4.4, -112, 0, -100, -110], sieteRamiro: [-2, 460, 6.4, -70, 30, -100, -105], sieteCopia: [-154, 384, 6.2, -70, 30, -100, -105],
    /* EL ARCO (arcoDN) */
    vestibulo: [0, 520, 1.25, -140, 40, -300, -170], arco: [0, 520, 2.4, -110, 40, 50, -120], arcoCerca: [0, 520, 3.6, -100, 60, 150, -110] },
  /* los sitios probados desde cámara (lo que corrige a DNV; ver el informe de B en PRODUCCION.md) */
  sitios: {
    PLAZA: { carmenGris: [-480, 640], llave: [-360, 950], rueda: [-300, 74, 976], grises: [[-420, 820], [120, 700], [260, 860], [420, 690], [-1000, 780], [760, 940]] },
    BAR: { rosa: [290, 530], tetera: [385, 520] },
    TEJADO: { reserva: [-268, 628], copia: [-120, 600], ramiro: [-540, 590], puerta: [-910, 620] } },
  enc: n => cEnc(...SITIOS_DN.cam[n]) };

LOAD_MO.push(['Lavando los asientos del 7 y subiendo al tejado…', () => { if (typeof busPaintMN === 'function') busPaintMN(); if (typeof DRX !== 'undefined' && !DRX.tjFloor && typeof tejadoPaint === 'function') tejadoPaint(); if (typeof DRX !== 'undefined' && !DRX.veFloor && typeof vestibuloPaintDR === 'function') vestibuloPaintDR(); }]);

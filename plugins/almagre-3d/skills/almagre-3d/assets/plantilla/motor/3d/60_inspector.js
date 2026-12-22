/* =====================================================================
   3D · INSPECTOR. Lo que un agente necesita saber de un cuadro sin mirar la imagen: quién sale, dónde, cuánto se le ve, si flota,
   si la luz está quemada y cuánto cuesta. Un cuadro entero cabe en ~150 tokens.
   ===================================================================== */
const INS = { w: 256, h: 144, F: null };
/* cuántos píxeles ocupa cada actor: solo él (total) y con todo delante (visible) */
function visibles(E, R_, cam) {
  if (!INS.F || INS.F.gl !== GLK) { INS.F = fbo(INS.w, INS.h, { byte: true, z: true }); INS.F.gl = GLK; } const act = R_.actores.slice(0, 24), est = E.q.sube().filter(q => q.mat.alfa !== 'mezcla' && !q.mat.fantasma).map(q => ({ ...q, m: M_ID, k: 0 })), buf = new Uint8Array(INS.w * INS.h * 4), cuenta = {};
  const pinta = (L_, k0) => { aFbo(INS.F); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const q of L_) { const B = cajaPor(q.M.B, q.m); if (!seVe(B, cam.VP)) continue; const mt = q.mat, P = programa('id', GLSL.mundoV, GLSL.idF, (mt.alfa === 'corte' ? 'CORTE' : '') + (q.M.inst ? ' INST' : '')); gl.useProgram(P.p); if (mt.doble) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE); uni(P, { uVP: cam.VP, uM: q.m, uMapa: texMat(mt), uUV: [1 / mt.cm[0], 1 / mt.cm[1]], uAlfaC: mt.corte ?? .5, uCorta: [0, 0, 0, 1], uId: [q.k / 255, 0, 0, 1] }); malla(q.M); }
    gl.readPixels(0, 0, INS.w, INS.h, gl.RGBA, gl.UNSIGNED_BYTE, buf); const n = {}; for (let i = 0; i < buf.length; i += 4) if (buf[i]) n[buf[i]] = (n[buf[i]] || 0) + 1; return n; };
  const it = R_.items.filter(q => q.mat.alfa !== 'mezcla').map(q => ({ ...q, k: act.findIndex(a => a.id === q.id) + 1 })), todo = pinta(est.concat(it)); act.forEach((a, i) => { const solo = pinta(it.filter(q => q.k === i + 1))[i + 1] || 0; cuenta[a.id] = { solo, ve: solo ? (todo[i + 1] || 0) / solo : 0 }; }); return cuenta;
}
const r1 = x => Math.round(x * 10) / 10, r0 = x => Math.round(x);
window.__inspecciona = t => {
  const e0 = { ...EST }; drawFrame(t); const est = { ...EST }, { E, cam, R: R_ } = ULT, i = FILM.tomas ? tomaEn(t) : 0, av = [], V = visibles(E, R_, cam), AR = [];
  for (const a of R_.actores) {
    const P = esquinas(a.B).map(p => aPantalla(p, cam)), del = P.filter(p => p[2] > cam.n); if (!del.length) { if (!a.cosa) AR.push({ id: a.id, fuera: 1 }); continue; } const x0 = Math.min(...del.map(p => p[0])) / W * 100, x1 = Math.max(...del.map(p => p[0])) / W * 100, y0 = Math.min(...del.map(p => p[1])) / H * 100, y1 = Math.max(...del.map(p => p[1])) / H * 100, v = V[a.id] || { solo: 0, ve: 0 }, dentro = Math.max(0, Math.min(100, x1) - Math.max(0, x0)) / Math.max(.1, x1 - x0);
    if (!v.solo) { if (!a.cosa) AR.push({ id: a.id, fuera: 1 }); continue; } if (a.cosa) continue;
    AR.push({ id: a.id, en: a.en.map(r0), caja: [x0, y0, x1, y1].map(r0), ve: r1(v.ve * 100) / 100, alto: r0(y1 - y0) });
    if (dentro < .82) av.push(`${a.id} cortado por el borde (${r0(dentro * 100)} % del ancho dentro)`); if (y0 < -12) av.push(`${a.id} sin cabeza: sube la mira o aléjate`);
    if (v.ve < .6) av.push(`${a.id} tapado (se ve el ${r0(v.ve * 100)} %)`); if (y1 - y0 < (a.alto < 60 ? 4 : 6)) av.push(`${a.id} muy pequeño (${r1(y1 - y0)} % del alto)`);
    if (!a.vuela) { const s = Math.max(...[[0, 0], [9, 7], [-9, -7], [7, -9], [-7, 9]].map(([x, z]) => E.q.altura(a.en[0] + x, a.en[2] + z, a.en[1] + 25))); if (s < -1e8) { av.push(`${a.id} no tiene suelo debajo`); } else if (a.en[1] - s > 4) av.push(`${a.id} flota ${r0(a.en[1] - s)} cm`); else if (s - a.en[1] > 4) av.push(`${a.id} hundido ${r0(s - a.en[1])} cm`); }
    for (const q of E.q.objs) { const c = [a.en[0], a.en[1] + a.alto / 2, a.en[2]]; if ([0, 1, 2].every(k => c[k] > q.B[k] && c[k] < q.B[k + 3]) && q.B[3] - q.B[0] < 400 && q.B[5] - q.B[2] < 400) av.push(`${a.id} está dentro de «${q.id}»`); }
  }
  const G = R_.actores.filter(a => !a.cosa); for (let p = 0; p < G.length; p++) for (let q = p + 1; q < G.length; q++) { const A = G[p].B, B = G[q].B, o = [0, 1, 2].map(k => Math.min(A[k + 3], B[k + 3]) - Math.max(A[k], B[k])); if (o.every(x => x > 6)) av.push(`${G[p].id} y ${G[q].id} se atraviesan`); }
  const c0 = rayo(E, cam.ojo, cam.f, 40, { dobles: true }); if (c0 < 25) av.push(`cámara pegada a una superficie (${r0(c0)} cm)`);
  /* luz del cuadro (sin diálogos): media, quemado y negro */
  const m = mk(64, 36), g = m.getContext('2d', { willReadFrequently: true }); g.drawImage(GLC, 0, 0, 64, 36); const d = g.getImageData(0, 0, 64, 36).data; let s = 0, q = 0, n = 0; const L_ = []; for (let k = 0; k < d.length; k += 4) { const l = (.3 * d[k] + .59 * d[k + 1] + .11 * d[k + 2]) / 255; L_.push(l); s += l; if (l > .96) q++; if (l < .035) n++; } const N = L_.length; L_.sort((a, b) => a - b); const med = s / N, ct = L_[N * .95 | 0] - L_[N * .05 | 0];
  if (q / N > .12) av.push(`quemado: ${r0(q / N * 100)} % en blanco (baja expo o la k de la luz)`); if (n / N > .55) av.push(`muy oscuro: ${r0(n / N * 100)} % en negro (sube ambiente o expo)`); if (ct < .16 && med > .08) av.push(`plano y sin contraste (${r1(ct * 100)} %)`);
  const dl = (FILM.dialogos || []).find(q => t >= q.t && t < q.end); if (dl && !R_.actores.some(a => (a.quien === dl.who || a.id === dl.who) && V[a.id] && V[a.id].solo)) av.push(`habla ${dl.who} y no sale en el plano`);
  return { t: r1(t), toma: i, escena: E.id, ojo: cam.ojo.map(r0), mira: cam.mira.map(r0), luz: { media: r0(med * 100), blanco: r0(q / N * 100), negro: r0(n / N * 100) }, actores: AR, avisos: av, coste: { llamadas: est.llamadas, ktri: r0(est.tris / 1000) } };
};
/* plano de la escena visto desde arriba, en texto: # muro, = ventana, - puerta · letras = objetos con id · MAYÚSCULA con @ = actor · ^ cámara. Fondo arriba. Encuadra los muros; otra zona: planta: [x0, 0, z0, x1, 1, z1] en la escena */
window.__planta = (id, t = 0, cols = 48) => {
  const E = montaEscena(ESCENAS[id]), B = E.planta || (() => { const b = caja0(); for (const m of E.q.muros) for (const q of [m.de, m.a]) cajaMas(b, [q[0], 0, q[1]]); return E.q.muros.length ? [b[0] - 40, 0, b[2] - 40, b[3] + 40, 1, b[5] + 40] : E.caja; })(), w = B[3] - B[0], d = B[5] - B[2], filas = Math.max(6, Math.min(40, Math.round(cols * d / w * .5))), M = [...Array(filas)].map(() => Array(cols).fill('·')), X = x => (x - B[0]) / w * cols | 0, Z = z => filas - 1 - ((z - B[2]) / d * filas | 0), pon = (x, z, c) => { if (M[z] && M[z][x] !== undefined) M[z][x] = c; }, ley = [];
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) { const h = E.q.altura(B[0] + (i + .5) / cols * w, B[2] + (filas - j - .5) / filas * d, 160); if (h < -1e8) M[j][i] = ' '; else if (h > 90) M[j][i] = '#'; }
  for (const m of E.q.muros) { const L = Math.hypot(m.a[0] - m.de[0], m.a[1] - m.de[1]); for (let u = 0; u <= L; u += w / cols / 2) { const c = m.huecos.find(q => u > q.u[0] && u < q.u[1]), k = u / L; pon(Math.max(0, Math.min(cols - 1, X(lerp(m.de[0], m.a[0], k)))), Math.max(0, Math.min(filas - 1, Z(lerp(m.de[1], m.a[1], k)))), c ? c.y[0] < 5 ? '-' : '=' : '#'); } }
  E.q.objs.forEach((q, k) => { const l = String.fromCharCode(97 + k % 26); ley.push(`${l} ${q.id} x${r0(q.B[0])}…${r0(q.B[3])} z${r0(q.B[2])}…${r0(q.B[5])} y${r0(q.B[1])}…${r0(q.B[4])}`); for (let z = Z(q.B[5] - .1); z <= Z(q.B[2]); z++) for (let x = X(q.B[0]); x <= X(q.B[3] - .1); x++) pon(x, z, l); });
  for (const a of recoge(E, t).actores) { pon(X(a.en[0]), Z(a.en[2]), '@'); ley.push(`@ ${a.id} (${a.en.map(r0)})`); } if (ULT && ULT.E === E) pon(X(ULT.cam.ojo[0]), Z(ULT.cam.ojo[2]), '^');
  return `${id} · ${r0(w)}×${r0(d)} cm · x ${r0(B[0])}…${r0(B[3])}, z ${r0(B[2])}…${r0(B[5])}\n` + M.map(f => f.join('')).join('\n') + '\n' + ley.join('\n');
};
/* hoja de contactos en un solo JPEG (base64): menos imágenes que mirar */
window.__hoja = (ts, cols = 4, ancho = 1600) => { const a = Math.floor(ancho / cols), h = Math.round(a * H / W), c = mk(a * cols, h * Math.ceil(ts.length / cols)), g = c.getContext('2d'); ts.forEach((t, i) => { drawFrame(t); const x = i % cols * a, y = (i / cols | 0) * h; g.drawImage(cv, x, y, a, h); g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(x, y, 58, 18); g.fillStyle = '#fff'; g.font = '13px monospace'; g.fillText(t.toFixed(1) + ' s', x + 5, y + 13); }); return c.toDataURL('image/jpeg', .88).slice(23); };
/* huella del cuadro: dos llegadas distintas al mismo t deben dar la misma (nada depende del camino) */
window.__huella = t => { drawFrame(t); const m = mk(48, 27), g = m.getContext('2d', { willReadFrequently: true }); g.drawImage(cv, 0, 0, 48, 27); return [...g.getImageData(0, 0, 48, 27).data]; };

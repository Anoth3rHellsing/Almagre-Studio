/* =====================================================================
   ALTA VOZ · PROMO 2 · «¿QUIÉN HABLA?» (sufijo P2). Sin destripes. Los vecinos levantan la vista, uno a uno, cuando suena «Buenos días, Almagre»:
     0:00  la película (9:46,5–9:50,6): el ding en los altavoces de feria de la plaza vacía y «Buenos días, Almagre.»; arriba, ¿QUIÉN HABLA?
     0:04  la bóveda, quieta (9:50,6–9:52,5 de la película, con un encuadre propio por cara): planos cortos de cinco vecinos con su ficha:
           «Lleva 60 años hablando por los altavoces.» · «Nadie le ha visto la cara.» · «Nadie sabe quién es.»
     0:15  Ramiro: «El viernes, Ramiro va a preguntar.» (el ding que empieza y se corta)
     0:19,5 el cartel común con VIERNES · 20:00.
   ===================================================================== */
const P2 = { A: 586.49, B: 590.62, DUR: 26.0 };
P2.S1 = P2.B - P2.A;              /* 4,17: empiezan las caras */
P2.CARA = 1.8;                    /* lo que dura cada cara */
P2.CARAS = [                      /* [id del elenco, ficha, x, z, y (asiento), frac (lo que ocupa), d, ft0 (hora de la película)] */
  ['severino', 'SEVERINO', -210, 880, 46, .5, 280],
  ['pipa', 'PIPA', 222, 566, 0, .45, 240],
  ['paz', 'DOÑA PAZ', -516, 1130, 44, .5, 280],
  ['beige', 'DR. BEIGE', -170, 1250, 0, .5, 300],
  ['secamanos', 'EL BARÓN', -60, 1330, 0, .5, 300],
  ['capitan', 'CAPITÁN NIEBLA', 120, 1420, 0, .45, 180]];
P2.S2 = P2.S1 + P2.CARAS.length * P2.CARA;   /* Ramiro */
P2.S3 = P2.S2 + 4.5;                          /* el cartel */
/* la bóveda a la hora ft con la cámara cam (la de la escena se cambia por la nuestra mientras se dibuja) */
function bovedaP2(ft, cam) { const f0 = bovCamAV; bovCamAV = () => cam; try { planoPRM(sceneVozAV, ft, null); } finally { bovCamAV = f0; } }
/* un plano corto de alguien en la bóveda: sube un poco la mirada y se acerca (u: 0…1 del plano) */
function caraP2(i, u, ft) { const [id, , x, z, y, frac, d] = P2.CARAS[i], c = bovCUAV(id, x, z, frac * lerp(.94, 1.06, sm(u)), { y, d, sy: lerp(-10, -60, sm(u)) });
  bovedaP2(ft, c); }
/* la ficha con el nombre: una tarjeta pequeña abajo a la izquierda */
function fichaP2(txt, u) { if (u <= 0) return; const k = kPRM(), e = sm(clamp(u / .18)), x = 26 * k, y = H * .8, px = 30 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = e; ctx.font = `700 ${px}px "Space Mono", ui-monospace, monospace`; const w = ctx.measureText(txt).width + 30 * k, h = px * 1.6;
  ctx.translate(x - (1 - e) * 40 * k, y); ctx.rotate(-.025);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(5 * k, 6 * k, w, h); ctx.fillStyle = 'rgb(244,238,222)'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgb(200,52,60)'; ctx.fillRect(0, 0, w, 4 * k); ctx.fillStyle = 'rgb(24,22,30)'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, 15 * k, h * .55);
  ctx.restore(); T0(); }
/* los rótulos del medio: [desde, hasta, [líneas]] */
const TXT_P2 = [[P2.S1 + .25, P2.S1 + 3.75, ['LLEVA 60 AÑOS HABLANDO', 'POR LOS ALTAVOCES.']], [P2.S1 + 3.85, P2.S1 + 7.35, ['NADIE LE HA', 'VISTO LA CARA.']], [P2.S1 + 7.45, P2.S2 - .05, ['NADIE SABE', 'QUIÉN ES.']],
  [P2.S2 + .45, P2.S3 - .1, ['EL VIERNES,', 'RAMIRO VA', 'A PREGUNTAR.']]];
function textosP2(t) { for (const [a, b, L] of TXT_P2) { if (t < a || t >= b) continue; const u = clamp((t - a) / .22), sal = clamp((b - t) / .15), ram = a > P2.S2;
    L.forEach((s, j) => rotuloPRM(s, H * (ram ? .14 : .13) + j * 62 * kPRM(), 56, ram ? '255,214,96' : j === L.length - 1 ? '200,255,224' : '255,250,240', Math.min(u, sal), { brillo: j === L.length - 1 && !ram ? 'rgba(120,255,180,.45)' : ram ? 'rgba(255,190,60,.35)' : null })); } }
PROMOS[2] = {
  DUR: P2.DUR, vol: 1,
  segs: [{ s0: 0, s1: P2.S1, nombre: 'Buenos días, Almagre', film: [P2.A, P2.B], fn: sceneVozAV, plan: () => null, corte: false },
    { s0: P2.S1, s1: P2.S2, nombre: 'Los vecinos', draw: u => { const i = Math.min(P2.CARAS.length - 1, Math.floor(u / P2.CARA)), v = u - i * P2.CARA; caraP2(i, v / P2.CARA, 590.62 + v * .5);
        fichaP2(P2.CARAS[i][1], v - .15); fadeTo('#000', Math.max(1 - clamp(v / .08), clamp((v - P2.CARA + .06) / .06))); } },
    { s0: P2.S2, s1: P2.S3, nombre: 'Ramiro', draw: u => { const e = sm(clamp(u / 4.5)); bovedaP2(590.7 + u * .3, bovCUAV('ramiro', 300, 600, lerp(.44, .54, e), { y: 30, d: 160, dx: 8, sy: lerp(-20, -40, e) }));
        fichaP2('RAMIRO LAGOS', u - .2); fadeTo('#000', Math.max(1 - clamp(u / .1), seg(u, 4.2, 4.5))); } },
    { s0: P2.S3, s1: P2.DUR, nombre: 'Viernes · 20:00', draw: u => cartelPRM(u, { fecha: 'VIERNES · 20:00', dur: P2.DUR - P2.S3 }) }],
  encima: (t, S) => { if (t < P2.S1) rotuloPRM('¿QUIÉN HABLA?', H * .34, 96, '255,214,96', 1, { borde: 14, brillo: 'rgba(255,190,60,.45)' }); textosP2(t); },
  son: E => { E.push([P2.S1 - .6, a => capaAV('dron', () => dronAV(a, P2.S3 - P2.S1 + .3, 1, { sube: .6 }))]);
    for (let i = 0; i < P2.CARAS.length; i++) E.push([P2.S1 + i * P2.CARA, a => thump(a, .45, 52)]);
    E.push([P2.S2, a => thump(a, .6, 48)]); E.push([P2.S3 - 1.1, a => micClicAV(a, 1)]); E.push([P2.S3 - .9, a => estaticaAV(a, 1.2, 3)]);
    sonCartelPRM(E, P2.S3, P2.DUR - P2.S3); },
  lechos: (t, S) => S && S.film ? t - S.s0 + S.film[0] : t < P2.S3 ? 591 : GOLPE_PRM() + (t - P2.S3 - .35),
};

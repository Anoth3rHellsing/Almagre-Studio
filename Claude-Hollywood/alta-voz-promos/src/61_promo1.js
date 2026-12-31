/* =====================================================================
   ALTA VOZ · PROMO 1 · «AVISO A LA POBLACIÓN» (sufijo P1). Sin destripes. La megafonía del pueblo interrumpe el scroll:
     0:00  la bocina sobre Rejilla, de noche y bajo la lluvia, con la franja ⚠ ESTO NO ES UN SIMULACRO; clic de micrófono y ding-dong;
           el teletipo: «AVISO A LA POBLACIÓN DE ALMAGRE» · «Se ruega a todos los vecinos…»
     0:05  la película (9:46,5–9:51,6): el ding en los altavoces de feria de la plaza vacía, «Buenos días, Almagre.» y la bóveda que se queda
           quieta (Tequila, mirando arriba); el teletipo sigue: «…que el viernes, a las 20:00…» · «…estén atentos
           a los altavoces.»
     0:10  otra vez la bocina, que chisporrotea: «LLEVA 60 AÑOS HABLANDO.» «NADIE SABE QUIÉN ES.»
     0:15  el cartel común con VIERNES · 20:00, sobre el golpe de la canción final.
   ===================================================================== */
const P1 = { DUR: 22.0, B: 5.4, C: 10.52, D: 15.0 };
const TELE_P1 = [[.8, 'AVISO A LA POBLACIÓN DE ALMAGRE'], [2.9, 'Se ruega a todos los vecinos…'], [6.5, '…que el viernes, a las 20:00…'], [8.7, '…estén atentos a los altavoces.']];
const LLUVIA_P1 = () => AVSIN.calle + 1;   /* la hora de la película cuyo ambiente es la calle de Rejilla bajo la lluvia */
/* la franja de aviso de arriba: rayas amarillas y negras, el triángulo y el texto */
function franjaP1(t, a = 1) { if (a <= 0) return; const k = kPRM(), h = H * .068, parpa = Math.floor(t * 2.2) % 2 === 0 ? 1 : .82;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(255,204,0)'; ctx.fillRect(0, 0, W, h);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, h * .16); ctx.rect(0, h * .84, W, h * .16); ctx.clip(); ctx.fillStyle = 'rgb(18,16,14)'; const st = 22 * k, off = (t * 40 * k) % (2 * st); for (let x = -2 * st - off; x < W + 2 * st; x += 2 * st) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + st, h); ctx.lineTo(x + 2 * st, 0); ctx.lineTo(x + st, 0); ctx.fill(); } ctx.restore();
  ctx.font = `${h * .62}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const txt = 'ESTO NO ES UN SIMULACRO', w = ctx.measureText(txt).width, tri = h * .5, gap = h * .32, x0 = (W - (w + tri + gap)) / 2;
  /* el triángulo de peligro, dibujado (la fuente no lo tiene) */ ctx.globalAlpha = a * parpa; ctx.fillStyle = 'rgb(18,16,14)'; ctx.beginPath(); ctx.moveTo(x0 + tri / 2, h * .24); ctx.lineTo(x0 + tri, h * .76); ctx.lineTo(x0, h * .76); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(255,204,0)'; ctx.fillRect(x0 + tri / 2 - tri * .05, h * .4, tri * .1, h * .2); ctx.fillRect(x0 + tri / 2 - tri * .05, h * .65, tri * .1, h * .06);
  ctx.globalAlpha = a; ctx.fillStyle = 'rgb(18,16,14)'; ctx.fillText(txt, x0 + tri + gap + w / 2, h * .54); ctx.restore(); T0(); }
/* la bocina: suena con el ding (S1) y chisporrotea (S3) */
const suenaP1 = u => u > .3 && u < 1.6 ? .55 + .45 * Math.abs(Math.sin((u - .3) * 9)) : u > 1.6 && u < 5 ? .12 : 0;
const chispaP1 = u => (u > .6 && u < 1.0) || (u > 2.1 && u < 2.35) || (u > 3.2 && u < 3.6) ? .5 + .5 * Math.abs(Math.sin(u * 40)) : 0;
PROMOS[1] = {
  DUR: P1.DUR, vol: 1,   /* el gancho tiene que oírse: a −14 LUFS */
  segs: [{ s0: 0, s1: P1.B, nombre: 'Aviso a la población', draw: u => bocinaRejillaPRM(u, { suena: suenaP1, dur: P1.B }) },
    { s0: P1.B, s1: P1.C, nombre: 'Buenos días, Almagre', film: [586.48, 591.6], fn: sceneVozAV, plan: () => null },
    { s0: P1.C, s1: P1.D, nombre: 'Nadie sabe quién es', draw: u => { bocinaRejillaPRM(u + 3, { suena: x => chispaP1(x - 3), dur: 8, ps: 6.3 }); if (u < .2) fadeTo('#000', 1 - u / .2);
        rotuloPRM('LLEVA 60 AÑOS HABLANDO.', H * .18, 58, '255,250,240', clamp((u - .3) / .25));
        rotuloPRM('NADIE SABE QUIÉN ES.', H * .25, 58, '200,255,224', clamp((u - 1.7) / .25), { brillo: 'rgba(120,255,180,.55)' });
        if (u > P1.D - P1.C - .2) fadeTo('#000', seg(u, P1.D - P1.C - .2, P1.D - P1.C)); } },
    { s0: P1.D, s1: P1.DUR, nombre: 'Viernes · 20:00', draw: u => cartelPRM(u, { fecha: 'VIERNES · 20:00', dur: P1.DUR - P1.D }) }],
  /* la franja, en la bocina (en la película, arriba va el bocadillo de la voz); el teletipo, abajo */
  encima: (t, S) => { if (t < P1.B || (t >= P1.C && t < P1.D)) franjaP1(t); teletipoPRM(t, TELE_P1, H * .8, { fin: P1.C - .15, px: 27 }); },
  son: E => { E.push([.1, a => micClicAV(a, 1)]); E.push([.32, a => dingMN(a, 1.15)]);
    E.push([.05, a => capaAV('dron', () => dronAV(a, P1.D - .3, 1, { sube: .5 }))]);
    sonTeletipoPRM(E, TELE_P1);   /* (teletipoPRM y sonTeletipoPRM, con el mismo cps: 24) */
    for (const [a0, b0] of [[.6, 1.0], [2.1, 2.35], [3.2, 3.6]]) E.push([P1.C + a0, a => estaticaAV(a, .9, Math.round(a0 * 10))]);
    E.push([P1.C + .3, a => thump(a, .5, 55)]); E.push([P1.C + 1.7, a => thump(a, .5, 50)]);
    sonCartelPRM(E, P1.D, P1.DUR - P1.D); },
  lechos: (t, S) => S && S.film ? t - S.s0 + S.film[0] : t < P1.D ? LLUVIA_P1() : GOLPE_PRM() + (t - P1.D - .35),
};

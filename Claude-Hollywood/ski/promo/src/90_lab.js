/* =====================================================================
   SKI · LA IMAGEN PROMOCIONAL · EL BANCO DE PRUEBAS (lo que se mira mientras se compone; no sale en los PNG)
   window.__dibujaPRS(nombre): un formato del cartel (16x9, 4x5, 9x16, banner) o una prueba:
     'mundo:<nombre>[@t]' (un decorado tal cual, MUNDOS_PRS, a su hora o a la hora t) · 'sprites' (hoja de poses de SKI, Brusca y Pliego).
   ===================================================================== */
const LAB_PRS = {
  paneles() { const L = FORMATOS_PRS['16x9'].lay(); fill('#000'); panelesPRS(L); },
  fotos() { const F = ['nadie', 'bosque', 'dunas'].map(n => mundoPRS(n)); fill('#000'); F.forEach((f, i) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(f, i * W / 3, 0, W / 3, H / 3); }); },
  sprites() { fill('#262430'); const cel = (id, f, x, y, c, txt) => { const cv_ = elencoCanvas(id, f); pxBlit(cv_, x, y, c); ctx.fillStyle = '#fff'; ctx.font = '12px monospace'; ctx.fillText(txt, x - 60, y + 14); };
    const P = { parches: 'pecho,brazo', hombro: 1, manoD: 1 }, c = Math.max(2, Math.round(H / 260));
    const L = [['ski', { vista: 'tres4', anim: 'alzar', i: 3, ...P }, 'alzar3'], ['ski', { vista: 'tres4', anim: 'alzar', i: 4, espada: 'ganga', doblez: .4, lazo: .3, ...P, expr: 'risa' }, 'alzar ganga'],
      ['ski', { vista: 'tres4', anim: 'guardia', i: 0, ...P }, 'guardia'], ['ski', { vista: 'tres4', anim: 'reposo', i: 0, ...P, expr: 'sarcasmo' }, 'reposo'],
      ['ski', { vista: 'frente', anim: 'guardia', i: 0, ...P }, 'frente guardia'], ['ski', { vista: 'tres4', anim: 'enderezar', i: 5, espada: 'ganga', ...P }, 'enderezar5'],
      ['ski', { vista: 'tres4', anim: 'alHombro', i: 0, espada: 'ganga', lazo: .3, ...P, expr: 'sarcasmo' }, 'alHombro'], ['ski', { vista: 'tres4', anim: 'tajoArriba', i: 1, ...P }, 'tajoArriba1']];
    L.forEach(([id, f, n], i) => cel(id, f, W * (.07 + (i % 4) * .14), H * (i < 4 ? .32 : .64), c, n));
    const B = [['brusca', { anim: 'reposo', i: 0, papel: .5, masca: 1 }, 'brusca papel'], ['brusca', { mira: 1, masca: 1, papel: .6 }, 'brusca mira'], ['pliego', { anim: 'ofrecer', i: 1 }, 'pliego ofrecer'], ['pliego', { anim: 'lengua', i: 7 }, 'pliego lengua'], ['pliego', { anim: 'firmar', i: 5 }, 'pliego firmar']];
    B.forEach(([id, f, n], i) => cel(id, f, W * (.62 + (i % 3) * .13), H * (i < 3 ? .32 : .64), c, n));
    ctx.fillStyle = '#fff'; ctx.font = '14px monospace'; ctx.fillText('brusca anims: ' + Object.keys(REP_ANIM_SK.brusca).join(' '), 10, H - 40); ctx.fillText('pliego anims: ' + Object.keys(REP_ANIM_SK.pliego).join(' '), 10, H - 20); },
};
window.__dibujaPRS = n => { if (FORMATOS_PRS[n.split('~')[0]]) return cartelPRS(n); if (n.startsWith('mundo:')) { const [m, t] = n.slice(6).split('@'); return mundoPintaPRS(m, t ? { t: +t } : {}); } if (LAB_PRS[n]) return LAB_PRS[n](); fill('#400'); };

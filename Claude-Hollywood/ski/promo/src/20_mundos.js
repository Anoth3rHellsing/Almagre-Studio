/* =====================================================================
   SKI · LA IMAGEN PROMOCIONAL · LOS TRES MUNDOS (fotos de los decorados de la serie, hechas con el motor)
   mundoPRS(nombre) pinta el decorado a pantalla completa (W × H del formato) con su cámara, su luz y su acabado, y lo copia a un lienzo
   (se guarda por tamaño: cada formato hace sus tres fotos una vez). El cartel las corta y las compone (30_cartel.js).
   MUNDOS_PRS[nombre] = { fn (el decorado: lomaSK, bosqueSetasSK, dunasSK…), plano (argumentos de cEnc), t (la hora de película: la nieve,
   las esporas y la aleta están en función de t), o (sus opciones), items (lo que se mete en su lista de profundidad) }.
   ===================================================================== */
const FOTOS_PRS = {};
/* el plano de cada mundo; el cartel lo puede reencuadrar con o.plano (cEnc: x, z, ps, yc, sy, cz, cy) */
const MUNDOS_PRS = {
  /* HVÍTMARK: la tierra de nadie de noche, con la bengala colgada, el cañón volcado, las alambradas y la nieve */
  nadie: { fn: () => tierraNadieSK, plano: DEC_ENC_SK.nadie.general, t: 20, o: { bengala: 1, nieve: .6, temblor: false, explosiones: [[19.55, 1900, 5600, .7], [19.2, -1300, 4300, .5]] } },
  trinchera: { fn: () => trincheraSK, plano: DEC_ENC_SK.trinchera.bengala, t: 20, o: { bengala: 1, nieve: .5 } },
  loma: { fn: () => lomaSK, plano: DEC_ENC_SK.loma.general, t: 20, o: { nieve: .3 } },
  lomaGrua: { fn: () => lomaSK, plano: DEC_ENC_SK.loma.grua, t: 20, o: { nieve: .3 } },
  /* EL BOSQUE DE SETAS GIGANTES: de día (pan recién hecho) o de noche (azul bioluminiscente) */
  bosque: { fn: () => bosqueSetasSK, plano: DEC_ENC_SK.bosque.general, t: 20, o: {} },
  bosqueOcaso: { fn: () => bosqueSetasSK, plano: DEC_ENC_SK.bosque.general, t: 20, o: { noche: .35, brillo: .6 } },
  bosqueSenda: { fn: () => bosqueSetasSK, plano: DEC_ENC_SK.bosque.sendero, t: 20, o: { noche: .85, brillo: 1 } },
  bosqueTarde: { fn: () => bosqueSetasSK, plano: DEC_ENC_SK.bosque.general, t: 20, o: { noche: .6, brillo: .8 } },
  bosqueNoche: { fn: () => bosqueSetasSK, plano: DEC_ENC_SK.bosque.general, t: 20, o: { noche: 1, brillo: 1 } },
  bosqueContra: { fn: () => bosqueSetasSK, plano: DEC_ENC_SK.bosque.contrapicado, t: 20, o: {} },
  aldea: { fn: () => aldeaSetasSK, plano: DEC_ENC_SK.aldea.general, t: 20, o: {} },
  /* EL MAR DE DUNAS: la tarde, con la aleta de la Vieja cortando la arena */
  dunas: { fn: () => dunasSK, plano: DEC_ENC_SK.dunas.aleta, t: 21, o: { sitio: 'ladera', hora: 'tarde', aleta: 18, varadero: false }, items: aletaPRS },
  dunasCresta: { fn: () => dunasSK, plano: DUN_ENC_SK.cresta.larga, t: 21, o: { sitio: 'cresta', hora: 'tarde', aleta: 18 } },
  dunasDia: { fn: () => dunasSK, plano: DEC_ENC_SK.dunas.general, t: 21, o: { sitio: 'ladera', hora: 'dia', aleta: 18, varadero: true } },
};
/* la aleta de la Vieja encima de su surco (la trayectoria la lleva el decorado: D.aleta(t)) */
function aletaPRS(put_, t, D) { const A = D && D.aleta ? D.aleta(t) : null; if (!A || typeof aletaSK !== 'function') return; aletaSK(put_, t, A.x, A.z, { asoma: A.k, rumbo: A.ang, surco: false, luz: 'tarde' }); }
/* pinta un mundo en la pantalla (sin copiarlo) */
function mundoPintaPRS(nombre, o = {}) { const M = MUNDOS_PRS[nombre], fn = M.fn(), t = o.t ?? M.t, pl = o.plano || M.plano; POS = {}; T_TP = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; SHX = SHY = 0; T0();
  camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const it = o.items || M.items;
  fn(put, t, { ...M.o, ...(o.o || {}), items: (put_, tt, D) => { if (it) it(put_, tt, D); if (o.alFinal) o.alFinal(put_, tt, D); } }); T0(); }
/* la foto de un mundo: un lienzo W × H (se guarda por nombre, tamaño y clave) */
function mundoPRS(nombre, o = {}) { const k = nombre + ':' + W + 'x' + H + ':' + (o.clave || ''); if (FOTOS_PRS[k]) return FOTOS_PRS[k];
  mundoPintaPRS(nombre, o); const c = mk(W, H); c.getContext('2d').drawImage(cv, 0, 0); return (FOTOS_PRS[k] = c); }

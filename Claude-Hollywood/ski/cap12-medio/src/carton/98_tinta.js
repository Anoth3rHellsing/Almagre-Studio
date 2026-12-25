/* CARTÓN · banco de pruebas de la tinta (se borra) */
actua(SKPA1.A, SKPA1.END, (t, D) => { const s = t - SKPA1.A, F = k => Object.fromEntries(TINTA_SK.map(p => [p, k])); if (s < 10) [1, .85, .7, .5, .3, .15, 0].forEach((k, i) => D.ski({ id: 'ski' + i, en: [-420 + i * 140, 200], vista: s < 3 ? 'frente' : s < 6 ? 'tres4' : 'espalda', anim: s < 3 ? 'quieto' : 'reposo', tinta: F(k) })); });
toma(SKPA1.A, 'libro', { ojo: [0, 150, -700], mira: [0, 90, 300], fov: 30 });
toma(SKPA1.A + 9, 'libro', { ojo: [0, 150, -700], mira: [0, 90, 300], fov: 30 });

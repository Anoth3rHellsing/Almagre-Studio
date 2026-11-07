/* =====================================================================
   LAS BURBUJAS SON ETERNAS · EL CONDE BURBUJA (PROVISIONAL: el agente A sustituye este archivo entero por el sprite de verdad)
   ===================================================================== */
Object.assign(MOODS, { conde: { cps: 15, every: 2, pitch: .92, wave: 'sawtooth', vol: .04, dur: .07 } });
ELENCO.conde = { ...ELENCO.tempano, nombre: 'Conde Burbuja', rol: 'Sifón del Club de Sinergia desde 1962', pelicula: 'Las burbujas son eternas', voz: { base: 196, paso: 1.02, onda: 'sawtooth' } };
ELENCO.ramiroSeco = { ...ELENCO.ramiro, nombre: 'Ramiro Lagos', rol: 'Ramiro esponjoso (secado con aire caliente)', pelicula: 'Las burbujas son eternas' };
Object.assign(ALTO, { conde: 150, ramiroSeco: 50, patitoKF: 26, titular: 90, portada: 76 });

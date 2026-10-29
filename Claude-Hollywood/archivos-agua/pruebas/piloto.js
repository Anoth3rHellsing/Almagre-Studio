/* El piloto de los bots: vive dentro de la página y da un paso de simulación por llamada a __stepRaw.
   Lo usan pruebas/recorrido.js (la partida entera) y las pruebas sueltas. */
module.exports = `
window.P = {
  n: 0,
  paso(held = [], press = []) { __stepRaw(held, press); this.n++; if (this.n % 30 === 0) drawFrame(); },
  /* los diálogos se pasan con E; las cinemáticas se ven enteras, a triple velocidad (E mantenida) */
  dialogos(max = 6000) { let i = 0; while ((enDialogo() || G.fade || G.cine) && i++ < max) this.paso(G.cine ? ['act'] : [], i % 5 === 0 && enDialogo() ? ['act'] : []); },
  irA(x, z, max = 6000) { for (let i = 0; i < max; i++) { this.dialogos(); if (G.enc || gotaVivas().length) this.pelear(); const R = G.R, dx = x - R.x, dz = (z ?? R.z) - R.z;
      if (Math.abs(dx) < 18 && Math.abs(dz) < 12) return true; const h = []; if (Math.abs(dx) >= 18) h.push(dx > 0 ? 'R' : 'L'); if (Math.abs(dz) >= 12) h.push(dz > 0 ? 'U' : 'D'); this.paso(h); } return false; },
  usar(txt, max = 600) { const ok = l => txt.split('|').some(t => l.includes(t)), o = cosasZona().find(c => ok(c.label)); if (o) this.irA(o.x, o.z); for (let i = 0; i < max; i++) { this.dialogos(); const c = G.cerca; if (c && ok(c.label)) { this.paso([], ['act']); this.paso(); return true; } this.paso(); } throw new Error('no encuentro: ' + txt + ' en ' + G.zona + ' (cerca: ' + (G.cerca && G.cerca.label) + ')'); },
  hablarEn(x, z, txt) { this.irA(x, z); return this.usar(txt); },
  caidas: 0,
  /* la pelea: primero, salir de lo que está avisado en rojo (o saltar lo amarillo); luego, a por la más cercana
     (el jefe, si está flojo; sus gotas, si las hay; si no, también el jefe). Las pelotas de Olga se devuelven de un golpe. */
  pelear(max = 40000) { let i = 0; while ((G.enc || gotaVivas().length || G.spawnQ.length) && i++ < max) { if (enDialogo() || G.fade || G.cine) { this.dialogos(); continue; }
      const R = G.R, Z = ZN(), vivas = gotaVivas(), pel = vivas.filter(g => gotaPeleable(g)), h = [], p = [], suelo = R.st === 'idle' || R.st === 'walk';
      let hx = 0, hz = 0, salta = false, tira = false;
      for (const P of G.peligros) {
        if (P.t === 'salta') { if (R.x > P.x0 && R.x < P.x1 && R.z > P.z0 - 30 && R.z < P.z1 + 10) salta = true; }
        else if (P.t === 'rect') { if (P.carga && Math.abs(R.z - (P.z0 + P.z1) / 2) < 40) { const d = (R.x - P.carga.x) * P.carga.dir; if (d > 0 && d < 170) salta = true; }
          if (R.x > P.x0 - 24 && R.x < P.x1 + 24 && P.z0 <= Z.z0 + 5 && P.z1 >= Z.z1 - 5) { hx = R.x > (P.x0 + P.x1) / 2 ? 1 : -1; if (Z.x1 - P.x1 < 60) hx = -1; if (P.x0 - Z.x0 < 60) hx = 1; }   /* lo que cae a lo ancho (el telón): de lado */
          else if (R.x > P.x0 - 24 && R.x < P.x1 + 24 && R.z > P.z0 - 16 && R.z < P.z1 + 16) { let d = (P.z0 + P.z1) / 2 > R.z ? -1 : 1; if (d < 0 && R.z - Z.z0 < (P.z1 - P.z0) + 20) d = 1; if (d > 0 && Z.z1 - R.z < (P.z1 - P.z0) + 20) d = -1; hz = d; } }
        else if (P.t === 'circ') { if (Math.hypot(R.x - P.x, (R.z - P.z) * 2.4) < P.r + 34) { hx = Math.sign(R.x - P.x) || (R.x < (Z.x0 + Z.x1) / 2 ? 1 : -1); if (R.x - Z.x0 < 80) hx = 1; if (Z.x1 - R.x < 80) hx = -1; hz = Math.sign(R.z - P.z) || 1; } }
        else if (P.t === 'tira') { hx = Math.sign(R.x - P.x) || 1; hz = -1; tira = true; } }
      /* con el paraguas en el equipo: si algo avisa encima, se abre (mientras aguante) en vez de huir */
      if ((salta || hx || hz) && !tira && suelo && herrDisponibles().includes('paraguas') && HT.aguante > .7) { if (herrActual() !== 'paraguas') this.paso([], ['herr']); else this.paso(['miga']); continue; }
      if (salta && suelo) p.push('jump');
      if (hx || hz) { if (hx) h.push(hx > 0 ? 'R' : 'L'); if (hz) h.push(hz > 0 ? 'U' : 'D'); this.paso(h, p); continue; }
      /* con pan en el equipo: si está flojo y nadie le toca, se come un trozo (si no, sigue la pelea) */
      if (R.come) { this.paso(); continue; }
      if (suelo && R.hp < 45 && (PRG.f.pan || 0) > 0 && herrDisponibles().includes('pan') && !vivas.some(g => Math.abs(g.x - R.x) < 220 && Math.abs(g.z - R.z) < 120)) { if (herrActual() !== 'pan') this.paso([], ['herr']); else { this.paso([], ['miga']); P.panes = (P.panes || 0) + 1; } continue; }
      const pelota = (G.proj || []).find(b => b.tipo === 'pelota' && !b.devuelta && b.t0 <= G.t && Math.hypot(b.x - R.x, b.z - R.z) < 110);
      if (pelota) { if (Math.abs(pelota.z - R.z) > 8) h.push(pelota.z > R.z ? 'U' : 'D'); if (Math.sign(pelota.x - R.x) !== R.face) h.push(pelota.x > R.x ? 'R' : 'L'); else if (i % 4 === 0) p.push('atk'); this.paso(h, p); continue; }
      const J = G.jefe && G.jefe.st !== 'dead' && gotaPeleable(G.jefe) ? G.jefe : null, minions = pel.filter(g => g.v !== 'jefe');
      const gs = J && jefeVul(J) ? [J] : minions.length ? minions : J ? [J] : vivas.filter(g => g.st === 'puddle');
      if (gs.length) { let g = gs[0], b = 1e9; for (const o of gs) { const d = Math.abs(o.x - R.x) + 2 * Math.abs(o.z - R.z); if (d < b) { b = d; g = o; } }
        const dx = g.x - R.x, dz = g.z - R.z, alto = g.y > 60 && g.v !== 'jefe', reach = g.v === 'jefe' ? gotaW(g) + 30 : 55, peligro = pel.some(o => (o.st === 'warn' || o.st === 'slam') && Math.abs(o.x - R.x) < 170);
        if (peligro && !alto && i % 3 === 0) p.push('jump'); if (Math.abs(dz) > 10) h.push(dz > 0 ? 'U' : 'D');
        /* el nubarrón, en lo alto: debajo, mirando hacia él, salto y patada */
        if (Math.abs(dx) > (alto ? 40 : reach)) h.push(dx > 0 ? 'R' : 'L');
        else if (alto) { if (suelo) { if (Math.sign(dx) !== R.face && Math.abs(dx) > 4) h.push(dx > 0 ? 'R' : 'L'); else p.push('jump'); } else if (R.st === 'jump' && R.y > 40) p.push('atk'); }
        else if (i % 7 === 0 && g.st !== 'puddle') { if (Math.sign(dx) !== R.face) h.push(dx > 0 ? 'R' : 'L'); p.push('atk'); } }
      this.paso(h, p); } this.dialogos(); },
  /* el viaje rápido por las alcantarillas (el mapa): M, elegir la zona, E */
  viajar(z) { if (G.zona === z) return; if (!mapaVisitada(z) || !MAPA_N[z] || mapaDe(G.zona) === z) return this.irZona(z); for (let i = 0; i < 60 && G.hs > 0; i++) this.paso(); this.paso([], ['mapa']); for (let i = 0; i < 30 && G.phase !== 'mapa'; i++) this.paso(); MAPA.sel = z; this.paso([], ['act']); this.dialogos(); if (G.zona !== z) throw new Error('el mapa no me lleva a ' + z); },
  /* las rutas entre zonas: por los bordes (de lado) y por las puertas */
  mapa: { ribera: { plaza: 'der', ulloa: 'izq' }, plaza: { ribera: 'izq', calle: 'der', teatro: ['puerta', 1900, 880, 'TEATRO'], cocina: ['puerta', -1900, 880, 'BRASA'] },
    calle: { plaza: 'izq', parque: 'der', molienda: ['puerta', CA.END - 230, 600, 'MOLIENDA'], hotel: ['puerta', HX, 620, 'MEDIALUNA'], estudio: ['puerta', 6300, 620, 'TEO'], piso: ['puerta', 7700, 620, 'FERMÍN'] },
    parque: { calle: 'izq', playa: 'der', cuartel: ['puerta', 3420, 640, 'ESTANQUE|CUARTEL'], reserva: ['puerta', 6600, 620, 'INVERNADERO'] }, playa: { parque: 'izq' },
    molienda: { calle: 'izq' }, cuartel: { parque: ['puerta', -440, 600, 'SUBIR'] }, reserva: { parque: 'abajo' },
    teatro: { plaza: ['puerta', -880, 1700, 'PLAZA'] }, cocina: { plaza: ['puerta', 615, 400, 'PLAZA'] }, hotel: { calle: ['puerta', -390, 400, 'CALLE'], azotea: ['puerta', 380, 500, 'AZOTEA'] }, azotea: { hotel: ['puerta', 0, 380, 'RECEPCIÓN'] },
    ulloa: { ribera: 'der', vestibulo: ['puerta', 0, -360, 'MANSIÓN'] }, vestibulo: { ulloa: ['puerta', 0, 170, 'JARDÍN'], sotano: ['puerta', -330, 230, 'SÓTANO'] }, sotano: { vestibulo: ['puerta', -720, 300, 'VESTÍBULO'] } },
  ruta(a, b) { const prev = { [a]: null }, q = [a]; while (q.length) { const z = q.shift(); if (z === b) break; for (const n in this.mapa[z]) if (!(n in prev)) { prev[n] = z; q.push(n); } }
    const r = []; for (let z = b; z !== a; z = prev[z]) r.unshift(z); return r; },
  irZona(dest, n = 0) { for (const z of this.ruta(G.zona, dest)) { const how = this.mapa[G.zona][z], Z = ZN(); if (!how) return n < 3 ? this.irZona(dest, n + 1) : null;
      if (how === 'izq') { this.irA(Z.x0, null); for (let i = 0; i < 90 && G.zona !== z; i++) this.paso(['L']); }
      else if (how === 'der') { this.irA(Z.x1, null); for (let i = 0; i < 90 && G.zona !== z; i++) this.paso(['R']); }
      else if (how === 'abajo') { this.irA(G.R.x, Z.z0); for (let i = 0; i < 90 && G.zona !== z; i++) this.paso(['D']); }
      else { this.irA(how[1], how[2]); this.usar(how[3]); for (let i = 0; i < 60 && G.zona !== z; i++) this.paso(); }
      this.dialogos(); if (G.zona !== z) { if (n < 3) return this.irZona(dest, n + 1); throw new Error('no llego a ' + z + ' desde ' + G.zona); } } },
};`;

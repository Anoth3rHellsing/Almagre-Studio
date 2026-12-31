/* LOS REMATES · cortos y sin bucle; suenan encima de la canción (Musica.remate) y se afinan solos a su tono. Uno por cosa que pasa, siempre el mismo: el jugador aprende qué significan. */
const REM = { compas: '4/4', bucle: false, corta: true, nivel: 'remate', sala: 'sala', forma: 'A' };
Musica.cancion('victoria', { ...REM, titulo: 'Victoria', vol: 1.27, bpm: 132, tono: 'd mayor', partes: { A: { ac: 'G,A | D', mel: 'b4:2 b4:2 d5:4 c#5:2 d5:2 e5:4 | f#5:3 e5:1 f#5:12' } },
  capas: { base: [ { inst: 'trompeta', linea: 'mel', v: 1 }, { inst: 'trompa', linea: 'mel', dia: -2, v: .6, pan: -.2 }, { inst: 'metales', ritmo: 'a---....a---a---|a---------------', reg: 50, v: .5, pan: .2 }, { inst: 'timbal', ritmo: '1.......1.1.1.1.|1...............', v: .7 }, { inst: 'plato', ritmo: '................|x...............', v: .6 } ] } });
Musica.cancion('encargo', { ...REM, titulo: 'Encargo cumplido', vol: 1.32, bpm: 126, tono: 'd mayor', partes: { A: { ac: 'D,A | D', mel: 'a4:2 d5:2 f#5:4 e5:2 c#5:2 e5:4 | d5:12 r:4' } },
  capas: { base: [ { inst: 'clarinete', linea: 'mel', v: 1 }, { inst: 'pizz', linea: 'mel', oct: 1, v: .7 }, { inst: 'fagot', ritmo: '1...5...1...5...|1-..............', reg: 38, v: .7 }, { inst: 'guitarra', ritmo: '..a...a...a...a.|a...............', reg: 52, v: .5, pan: .25 }, { inst: 'madera', ritmo: '................|......a.a.......', v: .5 } ] } });
Musica.cancion('hallazgo', { ...REM, titulo: 'Hallazgo', vol: 1.49, bpm: 150, tono: 'd mayor', sala: 'teatro', partes: { A: { ac: 'D', mel: 'd5:1 f#5:1 a5:1 d6:1 f#6:12' } }, capas: { base: [ { inst: 'celesta', linea: 'mel', v: 1 }, { inst: 'arpa', linea: 'mel', oct: -1, v: .8, pan: -.3 }, { inst: 'cristal', ritmo: '....a-----------', reg: 74, v: .5, pan: .35 } ] } });
Musica.cancion('descanso', { ...REM, titulo: 'Descanso', vol: 1.39, bpm: 72, tono: 'd mayor', partes: { A: { ac: 'G,A | D', mel: 'b4:4 a4:2 g4:2 e4:4 a4:4 | f#4:12 r:4' } }, capas: { base: [ { inst: 'silbido', linea: 'mel', oct: 1, v: .9 }, { inst: 'arpa', ritmo: '1.5.8.9.1.5.8.9.|1.5.8.9.0.......', reg: 43, v: .6, pan: -.3 }, { inst: 'cuerdas', ritmo: 'a-------a-------|a-----------....', reg: 50, v: .4, pan: .25 } ] } });
Musica.cancion('derrota', { ...REM, titulo: 'Derrota', vol: 1.43, bpm: 92, tono: 'd menor', partes: { A: { ac: 'Dm,Bb | A7,Dm', mel: 'd4:4 c4:4 bb3:4 a3:4 | c#4:6 r:2 d4:6 r:2' } }, capas: { base: [ { inst: 'fagot', linea: 'mel', v: 1 }, { inst: 'metales', linea: 'mel', v: .7, o: { sordina: true, cae: -1 }, pan: .2 }, { inst: 'tuba', ritmo: '1---....1---....|1---....1-------', v: .7 }, { inst: 'marco', ritmo: 'b...b...b...b...|b.......B.......', v: .6 } ] } });
/* Subir de nivel: la célula del bosque de setas (1 5 3 #4), a toda prisa y rematada arriba */
Musica.cancion('nivel', { titulo: 'Subes de nivel', bpm: 138, compas: '4/4', tono: 'f lidio', sala: 'sala', nivel: 'remate', bucle: false, corta: true, vol: 1.22,
  partes: { A: { ac: 'F:4,G:4,F:8', mel: 'f4:2 c5:2 a4:2 b4:2 c5:1 e5:1 f5:6', voz2: 'c4:2 a4:2 f4:2 g4:2 a4:1 c5:1 c5:6' } },
  forma: 'A',
  capas: { base: [
    { inst: 'trompeta', linea: 'mel', v: 1 },
    { inst: 'celesta', linea: 'mel', oct: 1, v: .7, pan: .2 },
    { inst: 'ocarina', linea: 'voz2', v: .5, pan: -.25, papel: 'voz' },
    { inst: 'arpa', ritmo: '........13589...', reg: 53, v: .5, pan: .3 },
    { inst: 'metales', ritmo: 'a--.a--.a-------', reg: 50, v: .4, pan: -.2 },
    { inst: 'timbal', ritmo: '1...1...1.......', v: .6 },
    { inst: 'triangulo_metal', ritmo: '........x.......', v: .4, pan: -.3 } ] } });

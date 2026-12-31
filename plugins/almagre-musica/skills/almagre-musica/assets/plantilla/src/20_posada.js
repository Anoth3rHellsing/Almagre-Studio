/* LA POSADA · refugio. Un vals de acordeón con un fagot que va de bajo. Lo que enseña: 3/4, frases de ocho con pregunta y respuesta, terceras con «dia». */
Musica.cancion('posada', { titulo: 'La posada', bpm: 160, compas: '3/4', tono: 'g mayor', sala: 'seca', nivel: 'normal', vol: 1.16,
  partes: {
    I: { ac: 'G | D7 | G | D7' },
    A: { ac: 'G | G | C | G | Am | D | D7 | G | G | Em | C | D | G | C | D7 | G',
      mel: 'd5:6 b4:2 d5:4 | g5:8 f#5:4 | e5:6 d5:2 c5:4 | b4:8 r:4 | c5:6 a4:2 c5:4 | f#5:8 e5:4 | d5:4 c5:4 a4:4 | b4:8 r:4 | d5:6 b4:2 d5:4 | g5:8 f#5:4 | e5:4 f#5:4 g5:4 | a5:8 r:4 | b5:4 a5:4 g5:4 | e5:4 g5:4 e5:4 | d5:6 e5:2 f#5:4 | g5:8 r:4' },
    B: { ac: 'Em | Em | Am | Am | D7 | D7 | G | B7 | Em | Em | Am | Am | C | C#dim | D7 | D7',
      mel: 'e5:4 b4:4 e5:4 | g5:8 f#5:4 | e5:4 c5:4 a4:4 | c5:8 r:4 | d5:4 a4:4 d5:4 | f#5:8 e5:4 | d5:4 b4:4 g4:4 | b4:4 d#5:4 r:4 | e5:4 b4:4 e5:4 | g5:8 f#5:4 | e5:4 c5:4 a4:4 | e5:8 r:4 | g5:6 f#5:2 e5:4 | g5:8 e5:4 | f#5:4 e5:4 c5:4 | a4:4 r:8' } },
  forma: 'I A A2 B', vuelve: 1,
  capas: {
    base: [
      { inst: 'acordeon', linea: 'mel', v: 1, en: 'A*' },
      { inst: 'clarinete', linea: 'mel', v: 1, en: 'B' },
      { inst: 'violin', linea: 'mel', dia: -2, v: .5, pan: -.35, en: 'A2' },
      { inst: 'pizz', linea: 'mel', v: .5, pan: .3, en: 'B' },
      { inst: 'fagot', ritmo: '1-..........|5-..........', reg: 38, v: .62 },
      { inst: 'guitarra', ritmo: '....a...a...', reg: 52, v: .5, pan: .3 },
      { inst: 'acordeon', ritmo: '....a.......', reg: 53, v: .28, pan: -.25, corta: .5, no: 'I' },
      { inst: 'pandereta', ritmo: '....x...o...', v: .4, pan: .4, en: 'A2 B' },
      { inst: 'palmas', ritmo: '............|............|............|....x...x...', v: .5, pan: -.1, en: 'A2' },
      { inst: 'madera', ritmo: 'g.......a...', v: .3, pan: -.4, en: 'I B' } ] } });

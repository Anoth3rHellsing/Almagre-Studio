/* LA NIEVE · paisaje. Lento y con aire: el silencio también está escrito. Lo que enseña: pocas notas largas, colchón, arpegio lejano y un chelo que toma el relevo. */
Musica.cancion('nieve', { titulo: 'La nieve', bpm: 60, compas: '4/4', tono: 'e menor', sala: 'cueva', nivel: 'calma', vol: 0.809,
  partes: {
    A: { ac: 'Em9 | Cmaj7 | G | D | Em9 | Cmaj7 | Am7 | Bm7',
      mel: 'b4:6 e5:6 f#5:4 | g5:10 r:6 | d5:6 b4:4 a4:6 | a4:10 r:6 | b4:6 e5:6 f#5:4 | e5:6 d5:2 b4:4 r:4 | c5:6 b4:2 a4:4 g4:4 | f#4:10 r:6' },
    B: { ac: 'Am9 | Em7 | Cmaj7 | G | Am9 | Em7 | F#m7b5 | B7',
      mel: 'e4:6 c4:4 a3:6 | b3:12 r:4 | g3:6 b3:4 e4:6 | d4:12 r:4 | e4:6 c4:4 a3:6 | g3:8 b3:4 r:4 | a3:8 c4:4 e4:4 | d#4:10 r:6' } },
  forma: 'A B A2', vuelve: 0,
  capas: {
    base: [
      { inst: 'cristal', linea: 'mel', v: 1, en: 'A' },
      { inst: 'violonchelo', linea: 'mel', v: 1, en: 'B' },
      { inst: 'silbido', linea: 'mel', oct: 1, v: .85, en: 'A2' },
      { inst: 'colchon', ritmo: 'a---------------', reg: 50, v: .5, pan: -.15 },
      { inst: 'kantele', ritmo: '1.5.8.5.9.8.5.8.', reg: 50, v: .4, pan: .35, en: 'A*' },
      { inst: 'arpa', ritmo: '1...5...8...5...', reg: 45, v: .42, pan: .3, en: 'B' },
      { inst: 'campana', ritmo: '................|........8.......|................|............5...', reg: 74, v: .3, pan: -.45 },
      { inst: 'violonchelo', ritmo: '1---------------', reg: 36, v: .42, en: 'A2' },
      { inst: 'contrabajo', ritmo: '1.......5.......', v: .45, en: 'A B' } ],
    peligro: [
      { inst: 'tambor', ritmo: 'x.....o.........', v: .7 }, { inst: 'cuerdas', ritmo: 'a---------------', reg: 50, v: .75, o: { trem: 8 } } ] } });

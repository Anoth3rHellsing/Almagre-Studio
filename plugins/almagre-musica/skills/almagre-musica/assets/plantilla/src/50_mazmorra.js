/* LA MAZMORRA · misterio. Una marimba que no se para, un clarinete grave y madera que gotea. Lo que enseña: tensión con pocas pistas y un pedal que no se mueve. */
Musica.cancion('mazmorra', { titulo: 'La mazmorra', bpm: 76, compas: '4/4', tono: 'a menor', sala: 'cueva', nivel: 'calma', vol: 0.82,
  partes: {
    I: { ac: 'Am | Am | Bb/A | Am' },
    A: { ac: 'Am | Am | Bb/A | Am | Am | Am | Dm/A | E7',
      mel: 'e4:8 f4:4 e4:4 | c4:8 r:8 | d4:8 f4:4 d4:4 | e4:8 r:8 | e4:8 f4:4 e4:4 | a4:6 b4:2 c5:8 | a4:4 f4:4 d4:8 | e4:8 g#4:4 r:4' },
    B: { ac: 'F | C | Dm | Am | F | C | E | E7',
      mel: 'c5:8 a4:8 | g4:12 r:4 | f4:8 a4:4 d5:4 | c5:12 r:4 | c5:8 a4:8 | g4:8 e5:8 | b4:8 g#4:8 | e4:8 r:8' } },
  forma: 'I A B A2', vuelve: 1,
  capas: {
    base: [
      { inst: 'clarinete', linea: 'mel', v: 1, en: 'A' },
      { inst: 'violonchelo', linea: 'mel', oct: -1, v: 1, en: 'B' },
      { inst: 'ocarina', linea: 'mel', v: 1, en: 'A2' },
      { inst: 'marimba', ritmo: '1.5.3.5.1.5.3.5.', reg: 57, v: .42, pan: .3 },
      { inst: 'contrabajo', ritmo: '1.......1.....v.', v: .5 },
      { inst: 'cuerdas', ritmo: 'a---------------', reg: 48, v: .3, pan: -.3, en: 'B A2' },
      { inst: 'madera', ritmo: '......a.........|...........o....|..g.............|.........a..o...', v: .4, pan: -.5 },
      { inst: 'marco', ritmo: 'b.............b.', v: .5 } ],
    peligro: [ { inst: 'cuerdas', ritmo: '1---------------', reg: 64, v: .65, pan: .4, o: { trem: 11 } }, { inst: 'timbal', ritmo: '1.......1.1.....', v: .7 } ],
    combate: [ { inst: 'tambor', ritmo: 'X..x..x.X..x..x.', v: .8 }, { inst: 'spiccato', ritmo: '1111111111111111', reg: 45, v: .55, pan: -.2 }, { inst: 'metales', ritmo: 'A.....a.........|............a.A.', reg: 50, v: .5, pan: .2, o: { sfz: true } }, { inst: 'charles', ritmo: 'x.o.x.o.x.o.x.oo', v: .3, pan: .3 } ] } });

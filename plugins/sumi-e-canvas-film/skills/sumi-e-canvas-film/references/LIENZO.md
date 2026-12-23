# Lienzo: 2D pintado

Una escena se describe **una vez**, por capas con profundidad, y se pinta en el material que pidas. La plantilla (`assets/plantilla-2d/src/60_carta.js`) es un cuento de 66 s con los cuatro. Todas las funciones y sus opciones: `API-LIENZO.md`.

## Esqueleto
```js
personaje('ana', { nombre: 'Ana', nina: true, alto: 190, ropa: '#c8452f', pelo: '#3a2722', peinado: 'trenza', bufanda: '#f0b83f' });
const R = [[1, -400], [6, 60]];                                    // [segundo, x]: camina de 1 a 6 s
escena('valle', { estilo: 'acuarela', viento: .8, luz: [-.6, .8], aire: { color: '#dfe6e4', k: .7 },
  capas: [                                                         // [profundidad, p => …, { blur }]   de lejos a cerca
    [0, p => p.cielo(['#7fb0cf', '#f6e3c6']).astro({ x: -430, y: 690 })],
    [.2, p => p.monte({ y: 250, alto: 330, color: '#7f9db4', nieve: true, funde: .4 }).velo(200, 320, '#f4f1e4', .7)],
    [.55, p => p.suelo({ y: 120, color: '#9db56a' }).casa({ x: -210, y: 120, ancho: 130 }).arbol({ x: 400, y: 116, alto: 160, tipo: 'pino' })],
    [1, p => p.suelo({ y: 0, color: '#8fae55', hierba: 22 }).arbol({ x: 250, alto: 520, tipo: 'cerezo', mece: .5 })] ],
  vivo(t, D) { D.particulas('petalos'); D.figura('ana', { ruta: R, cara: 'feliz' }); } });
const FILM = { titulo: 'Ana', DUR: 9, post: { marco: .7 },
  tomas: [{ t0: 0, escena: 'valle', aparece: 3, camara: t => travel(t, [[0, { y: 380 }], [4, { y: 340, zoom: 1.15 }]]) },
          { t0: 4, escena: 'valle', camara: t => encuadra('valle', t, ['ana'], { plano: 'entero' }) }],
  dialogos: [{ t: 1, txt: 'Una mañana, Ana salió.' }, { t: 6.4, who: 'ana', txt: '¡Hola!' }],
  events: () => [...melodia('A4 C5 E5:2', { t0: .5, inst: caja }), ...pasos(R)] };
bootFilm();
```

## Medidas
- La pantalla mide **1000 de alto** (1778 de ancho en horizontal, 563 en vertical). `x` derecha, **`y` arriba**, suelo en 0. La cámara de partida mira a `{ x: 0, y: 330, zoom: 1 }`: se ve de −170 a 830.
- **Profundidad**: 0 = cielo, no se mueve · .15–.4 = montañas · .5–.7 = fondo cercano · **1 = donde actúan** · 1.4 = primer término. Es paralaje, no tamaño: lo lejano dibújalo tú más pequeño y con la base más alta (`y: 120` a prof .55).
- Una niña mide 190, un adulto 240, una casa 200, un árbol 250–500.
- **La altura del suelo la da `p.suelo({ y })`** de esa profundidad (número o función de x): los personajes la pisan solos. Un `p.puente` también se pisa.

## Opciones de la escena
`estilo` · `luz: [x, y]` de dónde viene · `viento` 0…2 (telas, ramas, pétalos, humo) · `aire: { color, k }` lo lejano se acerca a ese color · `tinte: { color, k }` **de noche**: multiplica todo menos `brilla`, los astros y las luces · `acento` (tinta: el único color que se conserva, por defecto rojo) · `foco: { prof, k }` desenfoca lo que se aleja de esa profundidad · `post: { marco, vineta, papel, tono }` · `porEstilo: { papel: { capas, aire… } }` para cambiar algo solo en un material.

El **mismo decorado en otro material** se pide en la toma: `{ t0: 8, escena: 'valle', estilo: 'papel' }`. Con otro tiempo o estación, copia la escena: `escena('valle2', { ...VALLE, estilo: 'tinta', capas: […] })`.

## Qué pide cada material
| | Le va bien | Cuidado |
|---|---|---|
| `acuarela` | Paisaje, primavera, niebla, recuerdo | Colores medios y claros; el blanco es el papel. Oscuros solo en lo que importa |
| `tinta` | Invierno, silencio, montaña, tensión | Poco y bien puesto: deja aire. **Un** acento. Lo cercano oscuro, lo lejano casi papel |
| `papel` | Otoño, humor, ciudad, títulos | Formas grandes y colores vivos y distintos entre capas. Sin `funde`: ahí no hay degradados |
| `gouache` | Noche con luces, interior cálido, cartel | Pide `tinte` y muchas `brilla`; sombra fuerte |

Para que se vea bien: **tres valores** (fondo claro, medio, frente oscuro, o al revés de noche) · un color que solo lleve el protagonista · niebla (`p.velo`) entre planos lejanos · agrupa árboles y casas de a tres con tamaños distintos y deja un hueco donde actúan · algo en primer término solo en los bordes, con `{ blur: 3 }` · siempre algo que se mueva: ramas con `mece`, partículas, humo, agua.

## Piezas propias
Si no existe lo que necesitas, hazlo con `p.forma(puntos, color, o)`, `p.trazo(puntos, grosor, color)` y `p.brilla(…)`: sale en los cuatro materiales. Constrúyelo por partes con volumen (cara de luz, cara en sombra, detalle), no como una silueta. Si se mueve entero, `D.pieza('barco', p => …, { x, y, giro, caja })`; si depende de cada instante, `D.en(prof, g => …)` con el contexto crudo (ahí la **y va hacia abajo**).

## Personajes
- `D.figura(id, { ruta, pose, cara, lleva, … })`. **Camina solo**: el paso sale de lo que avanza la ruta, así que no patina; `corre: true` para correr. Unas 90–130 unidades por segundo al andar, 200–260 corriendo.
- **De una pose a otra**: `pose: ['pie', 'saluda', clamp((t - 5) / .5)]`. Un nombre suelto cambia de golpe.
- **Para que coja o toque algo**: `mano: [x, y]` lleva la mano a ese punto; `D.figura` devuelve `{ mano, cabeza }` para atar un objeto a la mano. Alcanza unas 0,28 veces su altura.
- Los `D.actor(id)` pixel del elenco también valen aquí y conservan su caja de diálogo de 8 bits.

- **Orden dentro de una misma profundidad**: `z` (0 de serie; mayor = delante). Para sentar a alguien en una barca o detrás de un mostrador: mitad de atrás con `z: -1`, la figura, mitad de delante con `z: 1`. Los tres comparten `y` y `giro` y así flotan juntos:
```js
const y = 6 * Math.sin(t * 1.3), giro = .03 * Math.sin(t * 1.1);
D.pieza('barcaA', fondoBarca, { x, y, giro, z: -1 }); D.figura('ana', { x, y: y + 20, giro, pose: 'sentado', vuela: true }); D.pieza('barcaB', bordaBarca, { x, y, giro, z: 1 });
```
- **Tocar a otro**: dibuja primero al otro y usa lo que devuelve: `const n = D.figura('nina', …); D.figura('ana', { mano: n.cabeza })`.
- `D.pieza(…, { nitidez: 2.5 })` si se verá muy de cerca · `{ vigila: true }` para que el inspector avise si esa pieza se tapa, se corta o se confunde (úsalo con lo que la historia necesita que se vea).
- Sobre un muelle o una mesa propios (sin `p.suelo`) se pisa en `y = 0`: ponle `y` tú, o declara `p.suelo` con esa altura.

## Cámara y transiciones
- **Con personajes, `encuadra()`**: sirve en horizontal y vertical y deja sitio al diálogo. Con `t` fijo no se mueve; con `t` los sigue. Para que siga y luego pare: `Math.min(t, 10)`.
- `travel()` para recorridos. Movimientos lentos: 100–150 unidades en 5 s. Una toma con zoom de 2 o más se pinta aparte a su resolución y sigue nítida.
- `entra`: `corte` (por defecto, dentro de una escena), `disolver` (pasa el tiempo), `tinta` (la siguiente se derrama sobre esta), `pagina` (cuento), `papel` y `negro` (cambio de acto), `mosaico` (Almagre). `aparece: 4` hace que la escena **se pinte sola**, capa a capa: resérvalo para una apertura o un momento importante.

## Dos recetas que no son pieza
- **Haz de faro que gira**: un solo cono con degradado, nunca varios encimados (se ven los bordes). `D.en(.5, g => { const a = Math.cos(t * .8), q = g.createLinearGradient(0, 0, 900 * a, 0); q.addColorStop(0, 'rgba(255,236,180,.7)'); q.addColorStop(1, 'rgba(255,236,180,0)'); g.globalCompositeOperation = 'lighter'; g.translate(xFaro, -yFaro); g.fillStyle = q; g.beginPath(); g.moveTo(0, -6); g.lineTo(900 * a, -90); g.lineTo(900 * a, 90); g.lineTo(0, 6); g.fill(); })`.
- **Oleaje** (`D.agua` es agua mansa): dos o tres `D.pieza('ola1', p => p.forma(cresta, color), { x: 40 * Math.sin(t * .7), y: 8 * Math.sin(t * .9) })` a profundidades .9, 1.1 y 1.3, más anchas que el cuadro y con fases distintas.

## Sonido
`noiseHit(at, dur, { type: 'bandpass' | 'lowpass' | 'highpass', f, f2, q, vol, atk })` es ruido filtrado (viento, golpe, papel); `f2` es a dónde llega. Volumen de todo: `FILM.audioInit = () => { AU.vol = 1.6; }` (2 de fábrica). Lo que más pesa en los LUFS es la melodía, no los lechos.

## Errores vistos
- **Primer término tapando al personaje:** hierba a prof 1.4 en todo el ancho se le echa encima al acercar la cámara. Solo en los bordes.
- **Un pie en el aire o hundido** casi siempre es `y` puesta a mano: quítala y deja que pise el suelo.
- **Piezas que saltan entre tomas:** se colocaron con `Math.random()`. Usa `p.az(a, b)` o `hsh(i)`.
- **Los objetos del agua** van en la misma profundidad que ella o mayor; `D.agua` refleja lo que ya está dibujado detrás.
- **Letra ilegible sobre el cielo:** los rótulos llevan halo, pero no pongas el título encima de la copa de un árbol: súbelo con `y: .3`.

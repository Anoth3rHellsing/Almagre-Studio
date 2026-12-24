# La música dentro de un juego

## En un juego web
Mete `dist/musica-juego.js` (motor, instrumentos y tus canciones; unos 80 KB, un solo nombre global: `Musica`) y:
```js
addEventListener('pointerdown', () => Musica.arranca(), { once: true });      // el navegador no deja sonar nada antes de un clic o tecla
// si el juego ya tiene sonido: Musica.arranca({ ac: miAudioContext, destino: miBusDeMusica, vol: 1 })
const dirige = Musica.director(Musica.DIRECTOR);                              // la tabla de src/90_juego.js
function cuadro() { dirige({ lugar: 'valle', peligro: .2, combate: false, jefe: null, menu: false, hondo: false, habla: false }); }
```
`dirige` se llama en cada cuadro con el estado; solo actúa cuando cambia. **No llames a `Musica.cambia` en cada cuadro por tu cuenta.** Lo que hace:
- **Lugar:** cambia al empezar una parte, con fundido. Al volver a un sitio, sigue por donde iba.
- **Peligro** (de 0 a 1; más de .5 enciende la capa `peligro`).
- **Combate:** si la canción del lugar tiene capa `combate`, la enciende en el pulso siguiente y no cambia de canción; si no, pasa a la de `combate`. Tarda `histeresis` segundos (5) en irse, para que no parpadee cuando un enemigo entra y sale.
- **Jefe:** canción propia (`jefe`, o `jefes: { ogro: 'ogro' }`), con redoble y desde el principio.
- **Menú, bajo el agua, alguien habla:** paso bajo y agache. La música no se corta.
- `capas: { fase2: 1 }` en el estado enciende capas propias de la canción.

### La tabla `DIRECTOR` (`src/90_juego.js`)
| Campo | |
|---|---|
| `lugares: { bosque: 'setas' }` | obligatorio: nombre del lugar en tu juego → id de la canción |
| `combate: 'refriega'` | canción de pelea para los lugares sin capa `combate`. Se puede omitir si todos la tienen |
| `jefe: 'jefe'`, `jefes: { sapo: 'sapo' }` | la canción de jefe por defecto, y las propias: con `estado.jefe = 'sapo'` suena `jefes.sapo`, y si no existe, `jefe` |
| `histeresis: 5`, `fundido: 1.6` | segundos que tarda en irse la pelea, y del fundido entre lugares |
| `combateAparte: true` | usa siempre la canción de `combate`, aunque el lugar tenga capa |
| `menuHz`, `hondoHz`, `habla` | cuánto se apaga con el menú (900), bajo el agua (500) y al hablar (.5) |

A mano: `Musica.cambia(id, { en: 'compas' | 'parte' | 'pulso' | 'ya', remate: true, fundido: 1.5 })`, `Musica.capas({ fase2: 1 })`, `Musica.ritmo(1.08)` (desde el compás siguiente), `Musica.para({ fundido: 2 })`.

## Capas o canciones distintas
| | Capas de la misma canción | Otra canción |
|---|---|---|
| Para | peleas cortas y frecuentes, sigilo, vida baja, fases de un jefe | jefes, peleas largas, cambios de sitio |
| Por qué | no rompe el paseo cada veinte segundos | marca que esto es distinto |
| Cuidado | la capa tiene que notarse (+0,5 a +3 LU; avisa por debajo de +0,4, por encima de +5 y si en alguna parte no se nota) y tocar en todas las secciones; mismo tempo que el paseo | hace falta puente: `remate: true` |

Una capa de combate buena trae ritmo (tambor, caja), empuje (ostinato en semicorcheas o corcheas) y peso (metales). Si dobla la melodía, en otra octava y por debajo (`v` .5 a .8, `papel: 'voz'`). No repite el bajo. Dos canciones de distinto compás se enlazan bien: el cambio cae en un pulso o en un compás de la que se va, y el redoble tapa la costura.

## Remates
`Musica.remate('victoria')` suena encima, agacha la canción y se afina a su tono. Hazlos de 1 a 5 s, uno por cosa que pasa y siempre el mismo. Llámalos cuando pasa la cosa, no cuando acaba su animación. `{ agacha: .5 }` si es muy pequeño.

## Cuánto dura
Bucle de 60 a 120 s en los sitios donde se está mucho rato, 45 basta en una tienda y 40–80 en una pelea. Con tres o cuatro secciones. Lo que más cansa es una melodía aguda que vuelve cada quince segundos: deja una sección sin ella.

## Que la imagen siga a la música
`Musica.pulso()` → `{ compas, paso, fase, golpe, parte, id }`. `golpe` vale 1 en cada pulso y cae a 0: sirve para que un farol lata, una tienda baile o un jefe pegue a compás.

## Volumen
`Musica.volumen(0…10)` es el ajuste del jugador: 2 dB por punto, el 8 es la mezcla medida. Guárdalo aparte de la partida. La música va por debajo de los efectos: si un golpe no se oye, no subas el golpe, agacha la música.

## Godot (4.3 o posterior)
`python scripts/exporta.py CARPETA --godot` deja `dist/godot/`: un OGG por capa, con la intro y el bucle dentro, y `musica.gd`, que ya sabe dónde salta cada bucle. Se copia entera a `res://musica/` y se añade `musica.gd` como Autoload con el nombre `Musica`. No hay que tocar los ajustes de importación.
```gdscript
Musica.pon("bosque")                 # cambia al compás siguiente
Musica.capas({"combate": 1.0})       # y 0.0 al acabar la pelea; espera unos segundos para que no parpadee
Musica.pon("sapo", 0.0)              # sin fundido: jefes
Musica.remate("victoria")
```
`90_juego.js` no hace falta: el director es solo para web, y en Godot decide el juego con esas llamadas. El volumen del jugador se pone en el bus `Musica`, que crea el propio script.

## Unity, Unreal y otros
`python scripts/exporta.py CARPETA --capas --ogg` deja en `dist/audio/` la intro, el bucle sin costura, las capas de los dos por separado y `canciones.json` con el compás y el segundo **del bucle** en que empieza cada parte. Con muchas canciones tarda un par de minutos. Pon las capas a la vez y cambia solo sus volúmenes; para cambiar de canción, espera al múltiplo siguiente de `segCompas`. OGG o WAV, nunca MP3 (añade silencio y se oye el salto).

## Pestaña dormida y móvil
Al ocultarse la página, `Musica.pausa()`; al volver, `Musica.sigue()` (si le diste el AudioContext del juego, paran también sus efectos). Si pasa de 220 fuentes a la vez (columna «voces»), quita pistas antes de culpar al móvil.

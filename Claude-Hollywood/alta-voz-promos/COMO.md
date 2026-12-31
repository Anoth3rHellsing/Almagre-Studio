# Promos de *Alta voz* · cómo se hace una

Cinco promos verticales (9:16) para el estreno, **sin destripes**. La lista de lo que no puede salir está en el encargo; en resumen: ni la máquina ni que la voz lo sea, ni el Club, el espejo, la planta 100, la cúpula, el fuego o la explosión; ni Piloto encendiendo nada; ni Rejilla apagándose, la mañana siguiente, el abrazo, el bar, las once o FIN; ni la orden de la Copia 3 ni la pelea del camión. Se puede: la premisa («Buenos días, Almagre»), los primeros ~10 minutos sin nada que destripe, la bocina sobre Rejilla bajo la lluvia, el reparto quieto y el farol apagado.

```bash
python build.py --promo N        # → dist/alta-voz-promo-N.html (+ -artifact.html); sin --promo, todas las que existan
PROMO=N node pruebas/barrido.js .25           # errores en cada instante + reproducción seguida
PROMO=N node pruebas/audio.js                 # __audioTest, LUFS y pico (de la promo entera y por segmentos); mídelo dos veces
PROMO=N node pruebas/capturas.js pN 0 25 .5 && python pruebas/hoja.py pN 11 174   # hoja cada 0,5 s
PROMO=N PRM_W=1080 PRM_H=1920 node pruebas/capturas.js pN-full 2 9 18 --lista     # a tamaño real
```
Todas las pruebas llevan la guardia de memoria (`pruebas/guardia.js`): no abren el navegador con menos de 4500 MB disponibles (`ESPERA=600` espera en vez de salir) y cierran el suyo si bajan de 1300. Un navegador cada vez.

## Archivos
- `src/50_base.js`: lo común (sufijo `PRM`). No se toca para una promo: si falta algo, se añade aquí con cuidado.
- `src/6N_promoN.js`: tu promo. **Todo lo tuyo lleva el sufijo `PN`** (`P2`, `P3`…): el build falla si un nombre se repite.
- `src/99_film.js`: el `FILM`. El build inyecta `const PROMO = N` y `99_film.js` despacha a `PROMOS[N]`.

## Una promo
```js
PROMOS[2] = {
  DUR: 24,                                  // segundos (20–28)
  vol: 1,                                   // el volumen relativo al de la película (por defecto .9); apunta a −14 LUFS
  segs: [                                   // uno detrás de otro; s0/s1 en segundos de la promo
    { s0: 0, s1: 4, nombre: 'Gancho', draw: (u, t) => bocinaRejillaPRM(u, { suena: .5 }) },   // dibujo propio (u = t − s0)
    { s0: 4, s1: 9, nombre: 'La plaza', film: [586.48, 591.48], fn: sceneVozAV, plan: ft => null },   // un plano de la película
    { s0: 9, s1: 16, nombre: 'Cartel', draw: u => cartelPRM(u, { fecha: 'HOY · 20:00', dur: 7 }) }],
  encima: (t, S) => { … },                  // lo que va por encima de todo (rótulos, teletipo, franjas); S = el segmento
  son: E => { E.push([.3, a => dingMN(a, 1)]); sonCartelPRM(E, 9, 7); },   // el sonido propio: [segundo de la promo, a => …]
  lechos: (t, S) => …,                      // la hora de la PELÍCULA cuyo ambiente suena en t (por defecto, la del plano; si no, nada)
};
```

### Poner un plano de la película
`{ film: [a, b], fn, plan }`: la escena `fn` (`sceneVozAV`, `sceneMananaAV`, `scenePlazaAV`, `sceneEstanqueAV`…) se dibuja a la hora de la película `ft = t − s0 + a`, reencuadrada en vertical. Los tiempos de cada escena y de cada línea están en `alta-voz/src/07_dialogos.js` (AVMAN, AVPLZ, AVVOZ…). **Corta en un corte de plano de la película** y sin frases a medias. Con el plano van solos:
- **su sonido** (los eventos de la película entre `a` y `b`, con las voces): `son: false` lo quita;
- **sus diálogos** (las líneas que empiezan dentro, con sus bocadillos): `lineas: false` los quita;
- un pestañeo a negro al entrar y al salir: `corte: false` lo quita.

**El encuadre** (`plan(ft)` devuelve uno, y puede cambiar de plano en plano):
- `null`: el de la película (en vertical se ve el tercio central);
- un número: corre la cámara tantos cm;
- `{ s: 'ramiro', ox, zk, yPant, alto, otro }`: centrado en alguien (`ox`, corrido en cm; `zk` > 1, más cerca; `yPant`, la altura en pantalla de su medio, en unidades de −500 a 500; `otro`, el plan si no sale);
- `{ m: ['rosa', 'ramiro'], margen, max, yPant }`: que quepan todos (se aleja lo justo);
- `{ x, z }`: centrado en un punto del mundo;
- `{ dx, zk, ty }`: a mano.

Quién está dónde lo anota cada personaje al dibujarse (`pxDraw`, `posMark`). Lo que se pinta de otra manera se anota con un envoltorio que llame a `anotaPRM(id, x, z)`. Para ver quién se anota en un plano: `PROMO=N node pruebas/notas.js t0 t1 paso`. Para probar un encuadre sin reconstruir: `window.DXP = 40` (o un objeto) en la consola, o en un archivo con `PRM_JS=…`. Para decidir por plano, `planoCiePRM(ft)`, `planoCupPRM(ft)` y `planoBarPRM(ft)` dan el nombre del plano. Para las demás escenas, copia la lista de planos de su módulo.

Las cargas de decorados de otras películas que no salen (`OMITE_PRM`) se saltan para ahorrar memoria (~2,4 GB por navegador en vez de ~3,2). Están comprobadas para la plaza, la bóveda y los planos del short. Si usas una escena nueva, mira en la hoja que no falta nada; si falta algo, quita su carga de `OMITE_PRM`.

### Traer sonido de la película a otra hora
`muevePRM(E, a, b, s0, { voces })` mueve los eventos de la película entre `a` y `b` para que `a` caiga en `s0`. Sirve, por ejemplo, para un golpe de música o el ding de la plaza (`AVVOZ.ding`). Sueltos: `dingMN(at, v)` (el ding-dong de Rejilla), `micClicAV`, `estaticaAV(at, v, k)`, `thump(at, v, f)`, `dronAV(at, dur, v, { sube })` (dentro de `capaAV('dron', …)`).

### Rótulos y utilería de pantalla (todo se mide por el ancho: `kPRM() = W / 562`)
- `rotuloPRM(txt, y, px, 'r,g,b', u, o)`: Bebas con borde; `u` (0…1) lo hace entrar de golpe.
- `teletipoPRM(t, [[t0, 'línea'], …], y, o)` y `sonTeletipoPRM(E, mismaLista)`: el aviso que se escribe letra a letra (mismo `cps` en los dos).
- `ledPRM(txt, cx, cy, paso, o)`: el letrero de LED de los títulos. Solo tiene las letras A L T V O Z.
- `velaPRM(c0, c1, y0, y1)`, `haloPRM(x, y, r, 'r,g,b', a)`, `tablaPRM(put_ => …)` (personajes en el mundo sobre un fondo propio, con `camSet(cEnc(…))`).
- `bocinaRejillaPRM(u, { suena, dur, ps, x })`: la bocina sobre Rejilla de noche bajo la lluvia (el plano de ambiente).

### El cartel común
`cartelPRM(u, { fecha: 'VIERNES · 20:00', estreno, pxFecha, dur })` dibuja ALMAGRE STUDIOS, ALTA VOZ en LED, «La película final de Ramiro Lagos», la fecha enorme (se lee a 320 px), ESTRENO EN EL CANAL y a Ramiro quieto con el farol apagado, de noche. `sonCartelPRM(E, s0, dur)` pone su golpe musical (el coro y la batería de la canción final, que caen a los 0,35 s). Dale 6–7 s. El fundido de sonido del final lo hace el `FILM` (`fundido`, 1,2 s).

### Antes de entregar
Barrido sin errores; audio sin errores, −14 LUFS y pico por debajo de 0,85 (dos medidas); hoja cada 0,5 s; capturas a 1080 × 1920, vistas a tamaño real y a 320 px. Y **revisa la hoja buscando destripes**: un plano de fondo puede enseñar más de lo que parece.

# Las desventuras de SKI · Especial «El hombre de la espada barata» · contrato de producción

El cruce con Ramiro Lagos. Las mismas reglas y la misma forma de trabajar que en el capítulo 5. **Léete primero `../cap5/PRODUCCION.md`**, las secciones «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa» e «Informe»: valen aquí palabra por palabra, cambiando `cap5` por `cruce`. Después:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`: los tiempos y las marcas (`python3 dialogos.py` imprime la línea de tiempo). Dura **12:00** (segunda vuelta);
- `src/05_base.js`: `skiEstadoSK(t)` (parches hasta el hombro derecho, `mojado`, `nenufar`);
- **`src/20_prestamos.js`**, la fachada de todo lo que viene de las películas de Ramiro (decorados, personajes, utilería, cámaras `CAM_CR`), y su informe: `/tmp/claude-0/s/817139543542/scratchpad/informes/cruce-esqueleto.md`. Su hoja: `pruebas/out/prestamos.png` (y las viñetas `pruebas/out/prestamo_*.png`); su banco: `node pruebas/prestamos.js` (`VINETAS=/ruta/mis.js OUT=nombre` para probar planos propios);
- las películas de donde sale cada cosa, para el tono y la puesta en escena de Ramiro: `../../panorama-para-mordisquear/` (el bar, Tequila), `../../dr-no-consta/` (el tejado, el Gran Escáner, las copias), `../../sin-tiempo-para-marchitarse/` (la planta cien, la megafonía, el becario), `../../operacion-toner/` (la Copia), `../../alta-voz/GUION.md` (los bocadillos con carácter).

## Qué tiene de especial
- **Dos mundos en un plano.** Los decorados y los vecinos son los de Almagre, tal cual; SKI, Brusca y Pliego son los de su serie, tal cual. No se redibuja a nadie al estilo del otro: el chiste es que no pegan. SKI mide 161 cm y Ramiro 49: **`SKI_K_CR = 1`, sin escalar a nadie**. En cada plano con los dos tiene que verse esa diferencia (planos a la altura del pato con SKI cortado por la cintura; planos a la altura de SKI con el pato abajo del todo).
- **Aquí el monstruo es SKI.** Los vecinos lo saludan como a uno más; el raro es él.
- **Ramiro gana todas las peleas y no hace el ridículo nunca.** Es el de sus películas: seco, elegante, mínimo. Habla lo justo y a veces solo dice «Cuac» (y Grímr lo traduce en un bocadillo debajo).
- **El bar** es un decorado gris: pinta en gris lo que va dentro; **SKI y los suyos van siempre en color** (se repintan en `o.color`).
- **Formato de SKI:** cabecera (ya está: «ESPECIAL · EL HOMBRE DE LA ESPADA BARATA», «* Este capítulo no consta.»), bocadillos y tarjeta final de piedra, con un sello de tinta torcido: **ÉTER: NO CONSTA · No se anota.**
- **El puesto de flores es de Carmen** (la cebolla morada), como en sus películas.
- La condición de carga de lo que vaya en `../src/` es `typeof SKRUI !== 'undefined'` (SKRET ya no existe). Aquí casi todo va en `cruce/src/` y no hace falta.

## Segunda vuelta: qué hay en cada archivo
La trama cambió: el especial pasa **después** de «Alta voz» (sin empresa, sin megafonía). Salieron la tele, el siete, la planta cien, el tejado, la oficina y el escáner (sus módulos, 52 y 56, ya no existen). La utilería de aquellas escenas sigue en `24_utileria.js` sin usarse.

| Archivo | Prefijo | Qué |
|---|---|---|
| `src/22_grises.js` | `gri` | El cuerpo de papel con agujeros donde SKI lleva éter |
| `src/23_pelea.js` | `pel` | Lo común de la pelea: `papelCR`, `pelPistaCR` (pistas de fotogramas clave), `pelParadaCR` (paradas de imagen), polvo, chispas, trozos, arcos, agua, y las poses nuevas de SKI |
| `src/47_ruinas.js` | `rui` | `sceneRuinasSK` (SKRUI): las ruinas, el contrato con foto, el que se levanta |
| `src/50_estanque.js` | `est` | `sceneEstanqueSK` (SKEST) |
| `src/54_tres.js` | `tre` | `sceneTresSK` (SKTRE): U1–U7, D1–D8 y el banco |
| `src/55_silla.js` | `sil` | `sceneSillaSK` (SKSIL): la mesa, la silla libre, la placa, el vale, el fondo de Almagre |
| `src/57_pelea.js` | `pea` | `scenePeleaSK` (SKPEL): cinco fases, cada una con sus pistas, sus golpes y su cámara |
| `src/59_vale.js` | `fal`, `val` | `sceneFaltaSK` (SKFAL) y `sceneValeSK` (SKVAL). Insertos dibujados aparte: `falManosCR` (el brazo sin mano y la mano negra; sprites por cápsulas en `falManoSprCR`) y `valRespaldoCR` (la mano sobre el cuero y su huella) |
| `src/58_diez.js` | `die` | `sceneDiezSK` (SKDIE) y `sceneFinSK` (SKFIN) |
| `src/65_musica.js` | `mc` | La música y el sonido |

`build.py` exporta además `sillaRR` y `placaSillaRR` (la silla libre de «Alta voz»). Es lo único tocado fuera de `src/`, `dialogos.py`, `pruebas/` y los dos documentos.

## Cómo se anima una pelea aquí
- **Una pista por personaje:** `[instante, {propiedades}, curva]`. Los números van desde la última clave que los tenga: si algo debe estar quieto y luego moverse, hace falta una clave de «mantener» justo antes.
- **Todos los instantes salen de las marcas** de `dialogos.py`. Los golpes se publican (`peaPistasA().golpes`…) y de ahí cuelgan la parada de imagen, el temblor, la cámara y el sonido.
- **Los bocadillos ocupan el 29 % de arriba** (el 42 % con el cuac traducido): en un primer plano la cara va de la mitad para abajo. `POS[quien]` se fija **después** de dibujar.
- **Primer plano de alguien al lado de otro:** mira quién queda delante; en `plazaCR` manda la z.

## Pruebas
`SK_TAG=rev node pruebas/hojas.js nombre t0 t1 paso cols ancho` (hojas de contacto) · `pruebas/poses.js` (poses sueltas) · `SK_TAG=rev VOZ=1 node pruebas/audio.js` · `pruebas/coste.js`.

## Los tiempos (de `dialogos.py`)
| Escena | Función | De | A |
|---|---|---|---|
| SKINT · Cabecera | `sceneIntroSK` | 0,0 | 16,8 |
| SKRUI · No hay nadie | `sceneRuinasSK` | 16,8 | 85,9 |
| SKEST · Peligro máximo | `sceneEstanqueSK` | 85,9 | 170,0 |
| SKTRE · Tres maneras | `sceneTresSK` | 170,0 | 295,9 |
| SKSIL · La silla libre | `sceneSillaSK` | 295,9 | 348,8 |
| SKPEL · La pelea | `scenePeleaSK` | 348,8 | 475,2 |
| SKFAL · Lo que falta | `sceneFaltaSK` | 475,2 | 546,0 |
| SKVAL · Vale por una silla | `sceneValeSK` | 546,0 | 639,9 |
| SKDIE · Las diez y pico | `sceneDiezSK` | 639,9 | 704,6 |
| SKFIN · No se anota | `sceneFinSK` | 704,6 | 720,1 |

# Archivos de A.G.U.A. · El primer año de Ramiro Lagos

Un juego para pasear por Almagre: sin mapa del mundo, se sale de una zona por un extremo y se entra en la siguiente. Es la precuela de toda la serie: antes del Doctor Beige, del Barón, de Rejilla y de A.L.M.A. Ramiro es el pato del estanque del parque y lleva la **gabardina clásica**: la beige con fedora.

Todo es código, como en las películas: un HTML, Canvas 2D y WebAudio, sin librerías.

```
python build.py                         # → dist/archivos-agua.html (+ -artifact.html para publicar)
node pruebas/recorrido.js [carpeta]     # el bot juega la partida entera, andando, y saca capturas de cada paso
```

## Almagre, de oeste a este

**La Ribera ⇄ la Plaza Mayor ⇄ la calle Almagre ⇄ el Parque del Invernadero ⇄ la Playa.**

Por dentro:
- **Molienda Reserva**, cruzando la calle;
- **el cuartel de A.G.U.A.**, buceando en el estanque del parque;
- **la Reserva Natural**, por la puerta del Invernadero.

Cada zona es el mapa de una película, sin tocar su código:
- la Ribera, la Plaza, la Playa y la Reserva: `mapas/src` (zonas compartidas);
- la calle y el parque: *Entre el Vapor y el Bit*;
- Molienda: *¿Para llevar?*;
- el cuartel: *Licencia para graznar*.

Cuando se va al borde aparece un cartel con la zona de al lado. Al llegar, su nombre y la hora.

## Los expedientes

A.G.U.A. (Agencia Gubernamental de Urgencias Acuáticas) lleva un año sin un solo caso y Rosa teme que la cierren.

| | Expediente | Qué pasa |
|---|---|---|
| 001 | **El recluta** | Una botella flota en el estanque: «Al fondo del estanque. Ahora». Rosa lo recluta («¿Nombre?» «Lagos. Ramiro Lagos.»), la Tetera le da la gabardina y la fedora y le entrena con sus gotas de prueba. |
| 002 | **La fuente que llora** | La fuente de la Plaza Mayor se desborda. Severino da fe; del pilón saltan gotas con cara. Alguien abrió la llave de paso del todo. |
| 003 | **Los patitos** | Tres patitos se han escapado: uno en Molienda, otro en la playa y otro en la Ribera. Le siguen en fila y vuelven al estanque. |
| 004 | **Goteras en Molienda** | A Valeria le llueve dentro del café. Desde entonces, el café es gratis y cura. |
| 005 | **La crecida** | Se abre al cerrar los otros tres. Al atardecer el río sube hasta el prado y trae un Gotón. Después, en el cuartel, el final del año. |

**La pista que lleva a *Agua pasada*:** dos arandelas de latón con una gota grabada y, al final, un sobre con un sello de gota que Rosa guarda en el cajón.

**Además:**
- **Seis recortes del *Eco de Almagre*** repartidos por las zonas. El premio es **el periódico con dos agujeros** de *Licencia para graznar*: escondido detrás de él (N), las gotas no le ven.
- **Las migas de pan explosivas** de la Tetera (I), desde el expediente 002. Ella las rellena en el cuartel.
- Desde que es agente, de vez en cuando caen **goteras sueltas** por la calle.
- Si Ramiro cae, despierta en el cuartel con un té con miel.

## Mandos

| | |
|---|---|
| Flechas / WASD | andar (arriba y abajo: hacia el fondo y hacia delante) |
| E / Enter | hablar, entrar, recoger |
| J / Z | golpe; tres seguidos: combo con gancho |
| K / X / espacio | salto; con golpe en el aire, patada voladora |
| dos toques a un lado + golpe | carrerilla |
| atrás + golpe | coz |
| L / C | giro de gabardina |
| andar contra una gota | agarrarla; con golpe la lanza en bolera |
| I | migas · N: periódico |
| Tab | el archivo de expedientes |
| P / Esc | pausa y mandos |

También se juega con mando (A salto, X golpe, B giro, Y hablar, RB migas, Select archivo) y en el móvil, con cruceta y botones.

La partida se guarda sola en el navegador al cambiar de zona y al cerrar un expediente. En la portada se elige **Continuar**.

## Cómo está hecho

Se concatenan, sin tocarlos:
- el núcleo;
- el motor de escenarios (sin el reproductor de películas ni el reencuadre vertical);
- el elenco y las marcas;
- las zonas de arriba;
- las Gotas de *Agua pasada* y las poses de *Cuac-fu*.

`build.py` falla si un nombre se declara dos veces.

| Archivo | Qué hace |
|---|---|
| `src/10_zonas.js` | La tabla de zonas:<ul><li>la franja donde se anda y lo que la bloquea (la fuente, la mesa del laboratorio);</li><li>la cámara de cada una (en la playa, sobre el paseo, para que la barandilla no tape la arena);</li><li>los bordes y las puertas, el ambiente y la música.</li></ul>El parque no tiene gancho de personajes: se meten en su lista de profundidad antes de llamarlo. |
| `src/15_sprites.js` | Los sprites del arcade: Ramiro con las poses de Cuac-fu y la gabardina clásica, los patitos y las Gotas. Pivote en lo pintado, sombra cuadrada. |
| `src/20_ramiro.js` · `30_gotas.js` · `40_combate.js` | Los verbos, las Gotas y los golpes del arcade de *Agua pasada*. Paseando sin gotas a la vista, Ramiro anda un 45 % más ligero. |
| `src/50_dialogo.js` | La caja de diálogo estilo RPG: retrato, letra a letra y bleeps con la voz de cada personaje. |
| `src/55_casos.js` | El guion del juego: los expedientes, lo que dice cada vecino según el momento, los patitos, los recortes, los encuentros (oleadas que caen del techo, saltan de la fuente o suben del río) y el final. |
| `src/60_hud.js` | El HUD, los carteles de los bordes, el sello de «EXPEDIENTE CERRADO», el archivo en una carpeta de cartón, la pausa, la portada y los créditos. |
| `src/70_sonido.js` | El sintetizador del arcade y un tema de espías propio (mi menor, surf de 8 bits) en cuatro modos: paseo, pelea, cuartel y café. Lechos de ambiente por zona. |
| `src/80_juego.js` | El bucle a pasos fijos de 1/60 s y dos relojes: el de la pelea, que se para, y el del mundo. Fundidos entre zonas, guardado, migas, periódico, patitos y el modo prueba. |

**Modo prueba:**
- `__game()`, `__step(n, 'R atk', 'act')`, `__stepRaw(held, press)`;
- `__ir(zona, x, z)`, `__prg()`;
- `__perf(n)`, `__audioTest()`, `__renderAudio(seg)`.

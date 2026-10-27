# Archivos de A.G.U.A. · El primer año de Ramiro Lagos

Un juego para pasear por Almagre: sin mapa del mundo, se sale de una zona por un extremo y se entra en la siguiente. Es la precuela de toda la serie: antes del Doctor Beige, del Barón, de Rejilla y de A.L.M.A. Ramiro es el pato del estanque del parque y lleva la **gabardina clásica**: la beige con fedora.

Todo es código, como en las películas: un HTML, Canvas 2D y WebAudio, sin librerías.

```
python build.py                         # → dist/archivos-agua.html (+ -artifact.html para publicar)
node pruebas/recorrido.js [carpeta]     # el bot juega la partida entera (con los jefes y el mapa) y saca capturas de cada paso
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
| 001 | **El recluta** | Una botella le da en la cabeza mientras duerme en el estanque: «Al fondo del estanque. Ahora». Rosa lo recluta («¿Nombre?» «Lagos. Ramiro Lagos.»), la Tetera le viste (escena del equipo) y le entrena con sus gotas de prueba. Rosa le da el mapa de las tuberías. |
| 002 | **La fuente que llora** | La fuente de la Plaza Mayor se desborda. Severino da fe; del pilón saltan gotas con cara y luego ruge el **León del Caño**. Alguien abrió la llave de paso del todo. |
| 003 | **Los patitos** | Tres patitos se han escapado: uno en Molienda, otro en la playa (en un castillo de arena que vigila **Olga la Ola**) y otro en la Ribera. Le siguen en fila y vuelven al estanque. |
| 004 | **Goteras en Molienda** | A Valeria le llueve dentro del café. Desde entonces, el café es gratis y cura. |
| 005 | **El hidrante** | Se abre al cerrar los otros tres. De noche, Iván llama: un hidrante va suelto por la calle Almagre. |
| 006 | **La crecida** | Al atardecer el río sube hasta el prado y trae al Rey Gotón. Después, en el cuartel, el final del año. |

**La pista que lleva a *Agua pasada*:** cada jefe deja una gota grabada (dos arandelas de latón, el silbato de Olga, una etiqueta «Revisada. G.» en Vaporetta, la tapa de Don Hidrante) y el Rey Gotón cuenta que su corona se la dio «un señor muy alto, con una gota en el sombrero». Al final, un sobre con un sello de gota que Rosa guarda en el cajón.

**Además:**
- **Seis recortes del *Eco de Almagre*** repartidos por las zonas. El premio es **el periódico con dos agujeros** de *Licencia para graznar*: escondido detrás de él (N), las gotas no le ven.
- **Las migas de pan explosivas** de la Tetera (I), desde el expediente 002. Ella las rellena en el cuartel.
- Desde que es agente, de vez en cuando caen **goteras sueltas** por la calle; cada zona tiene sus visitas.
- **Se cura solo:** si pasan 5 s sin recibir un golpe, la vida sube poco a poco (5 por segundo) hasta el 75 % fuera de las peleas y hasta el 50 % en plena pelea. La barra se pone verde y una muesca marca hasta dónde llegará. Para llenarla del todo, el té de la Tetera o el café de Valeria.
- Si Ramiro cae, despierta en el cuartel con un té con miel.

## Los jefes

Uno por expediente, todos nuevos (ninguno es del lore de la serie). Casi siempre están acorazados: el golpe entra al 12 %, con su «¡CLONK!». Cada uno tiene un momento de flojera que se aprende, y entonces la barra parpadea y dice **¡AHORA!**. A media vida pasan a la fase 2. Todo lo que hace daño se avisa antes en el suelo: en rojo, apártate; en amarillo, salta.

| Jefe | Dónde | Qué hace | Cuándo se le pega |
|---|---|---|---|
| **El León del Caño** · «Escupe más que habla» | La plaza | Un chorro a ras de suelo (cambia de carril), bolas de agua en arco y, en la fase 2, llama a sus gotas. | Después del chorro se atraganta: ¡COF! ¡COF! |
| **Olga la Ola** · «Socorrista. Nadie sabe de quién» | La playa | Pita y manda una ola por la arena (se salta); tira pelotas de playa; se alza y rompe encima. | Tendida en la arena después de romper, o mareada si le devuelves una pelota de un golpe. |
| **Vaporetta** · «Cafetera exprés. Muy exprés» | Molienda | Vapor por delante (ni saltando: apártate o ponte detrás), tazas que dejan charcos de café que frenan y, en la fase 2, embestidas. | Sin presión después del vapor; atontada después de chocar con la pared. |
| **Don Hidrante** · «Treinta años sin un incendio» | La calle, de noche | Pisa tres veces y embiste (cambia de carril o sáltalo en el último momento), géiseres bajo los pies y, en la fase 2, gira con las dos bocas. | Destapado después de la embestida o del giro. |
| **El Rey Gotón** · «Su corona es una chapa» | La Ribera, en la crecida | Pisotón real con dos ondas (se saltan), remolino que arrastra hacia el río, la corona como bumerán y súbditos de barro. | Cuando se le cae la corona: «¡MI CORONA!» |

Su música es «La pelea gorda»: un ostinato que sube por cromatismos, órgano a golpes y, en la segunda parte, el riff de Ramiro. Si Ramiro cae, despierta en el cuartel y el jefe le espera en su sitio.

## Las cinemáticas

Todas en el motor del juego, con franjas negras, subtítulos con retrato y voz, carteles de presentación y, sobre todo, chistes:
- **La intro:** Ramiro duerme en el estanque; una botella le da en la cabeza; Anselmo opina que «será el reciclaje».
- **El equipo:** la Tetera le viste: la gabardina, la fedora que cae del techo y unas gafas de sol que Rosa no aprueba («Eso es de otra agencia»).
- **Cada jefe** se presenta con su cartel y cae con su chiste: el León escupe la arandela, Olga permite el baño «con manguitos», Vaporetta hace un capuchino con un pato en la espuma (y a Ramiro le queda bigote), Don Hidrante consigue trabajo regando las macetas de Iván y el Rey Gotón pide quedarse la corona.
- **El final del año:** una tarta de pan, «Lagos. Ramiro Lagos.» y la carta que Rosa guarda en el cajón.

P o Esc las saltan; mantener E, J o K las pasa a triple velocidad.

## El mapa de las tuberías (viaje rápido)

Rosa se lo da al acabar el entrenamiento: «Todas las alcantarillas de Almagre llevan a alguna parte». **M** (o el botón MAPA, o LB) abre un pergamino de Almagre con las zonas, por dónde va Ramiro y una «!» donde hay algo que hacer. Se elige una zona ya visitada y Ramiro se mete por la alcantarilla (¡GLUB!) y sale por la de allí (¡BLUP!). En cada zona hay una tapa con la gota de A.G.U.A. Durante una pelea no se puede.

## Día y noche

La hora avanza con cada expediente. El parque se pone naranja al atardecer y de noche desde las 19:30; la calle, la playa y el Invernadero, que no traen noche propia, se oscurecen con un velo azul. Don Hidrante se pelea de noche.

**Los vecinos ya le conocían, pero como el pato del estanque.** Nadie en Almagre sabía que Ramiro fuera agente (ni él). La primera vez que cada uno le ve con la gabardina y la fedora da un respingo y suelta lo suyo en un bocadillo, sin parar el juego, y Ramiro contesta:
- Teo: «¿¡Ramiro!? ¿Gabardina? ¿Sombrero? ...Esto lo cuento en la cocina.»
- Fermín: «¡AAAH! ¡Un pato con gabardina! ...Ah, eres tú, Ramiro. ...¡AAAH! ¡ERES TÚ!»
- Severino: «Doy fe de que es el pato del estanque. Y de que lleva gabardina. Lo que no doy es crédito.»
- y así Anselmo, Iván, Lucía, Inés, Valeria, Nora, Mateo, Hortensia y Aguada.

## Los enemigos

| | Cómo es | Cómo se gana |
|---|---|---|
| **Gota** | La de *Agua pasada*: avisa («!») y embiste. | Golpe flojo: se parte en dos gotitas; fuerte: revienta. Dos que embisten a la vez y fallan se funden en un **Gotón**, que hay que saltar cuando pisa. |
| **Gota de barro** | Marrón, más dura y más lenta. | Al reventar deja un charco de barro que frena a Ramiro. Dos de barro hacen un Gotón de barro. |
| **Granizo** | Un cubito pequeño que llega en granizada y embiste rodando muy deprisa. | Se rompe de un golpe. Se salta. |
| **Chorrito** | Lleva un surtidor en la coronilla, se queda lejos y dispara bolas de agua. | Se saltan, o se devuelven de un golpe: la devuelta les da a ellos. |
| **Nubarrón** | Flota a la altura de un salto, se pone encima y llueve. | Patada en el aire (o migas): cada golpe lo baja al suelo un rato, y abajo, a golpes. |
| **El charco que mira** | Un charco con dos ojos, tumbado en el suelo. | Se levanta cuando Ramiro pasa cerca. |

La primera vez que sale cada uno, una pista lo explica.

| Encuentro | Oleadas |
|---|---|
| Entrenamiento | gotas y gotitas |
| La fuente | gotas; luego gotas y **chorritos** |
| Goteras en Molienda | **charcos que miran**; un **nubarrón** de la cafetera; un Gotón |
| La crecida | **barro**; una **granizada** con chorrito y Gotón; un Gotón de barro, chorrito y nubarrón |
| Goteras sueltas | en la plaza, chorritos; en la calle, charcos; en el parque, nubarrones; en la playa, granizo; en la Ribera, barro |

## La música

Una canción por zona, todas sintetizadas. En cuanto aparecen gotas suena **el tema de Ramiro** de *Licencia para graznar* (guitarra surf en mi menor) en **versión extendida**: intro con el acorde de espías, el riff, el riff doblado con acordes, una parte B nueva, un puente con redoble que sube por cromatismos, el riff un tono más arriba y un final con paradas. Al repetir vuelve al riff.

| Dónde | Canción |
|---|---|
| Portada | El tema de Ramiro en caja de música |
| Peleas | El tema de Ramiro (versión extendida, 150 BPM) |
| La Plaza Mayor | Vals con acordeón (3/4) |
| La calle Almagre | Swing con contrabajo, ride y trompeta con sordina |
| El parque | Arpa y flauta |
| La Ribera | Giga con silbato y bodhrán (6/8) |
| La playa | Surf en la mayor |
| La Reserva | Celesta y colchón, muy despacio |
| Molienda | Bossa nova |
| El cuartel | Pulso grave y sónar |
| Créditos | El tema de Ramiro a su tempo de siempre |

**El volumen se cambia** en la portada y en la pausa: música y efectos por separado, de 0 a 10 (izquierda y derecha). Se guarda en el navegador. La pausa dice qué canción suena.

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
| M | el mapa de las tuberías (viaje rápido) |
| Tab | el archivo de expedientes |
| P / Esc | pausa, mandos y volumen (y saltar una cinemática) |

También se juega con mando (A salto, X golpe, B giro, Y hablar, RB migas, LB mapa, Select archivo) y en el móvil, con cruceta y botones.

Si se deja a Ramiro quieto un rato, piensa en voz alta. Fuera de las peleas pasea tranquilo; solo pone cara de pocos amigos cuando hay gotas.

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
| `src/20_ramiro.js` · `40_combate.js` | Los verbos y los golpes del arcade de *Agua pasada*. Paseando sin gotas a la vista, Ramiro anda un 45 % más ligero; en el barro, a la mitad. |
| `src/35_jefes.js` | Los cinco jefes: sus sprites pintados a mano en cuadrícula, sus ataques, los peligros avisados en el suelo (que también lee el bot), las bolas en arco y la barra de vida. |
| `src/57_cine.js` · `58_escenas.js` · `59_escenas_jefes.js` | El motor de cinemáticas (planos con zona, cámara, actores, subtítulos, efectos y carteles; todo por el reloj de la cinemática) y sus guiones. |
| `src/75_mapa.js` | El mapa de las tuberías: el pergamino, las tapas de alcantarilla y el viaje. |
| `src/30_gotas.js` | Las Gotas y su familia: una sola entidad con variante (`g.v`: agua, barro, granizo, chorro, nube) y el charco como forma de llegar. Las bolas del chorro y el nubarrón, con su propio dibujo. |
| `src/50_dialogo.js` | La caja de diálogo estilo RPG: retrato, letra a letra y bleeps con la voz de cada personaje. |
| `src/55_casos.js` | El guion del juego: los expedientes, lo que dice cada vecino según el momento (y su susto la primera vez), los patitos, los recortes, los encuentros (oleadas con nombre de enemigo que caen del techo, saltan de la fuente, suben del río o esperan en un charco) y el final. |
| `src/60_hud.js` | El HUD, los carteles de los bordes, el sello de «EXPEDIENTE CERRADO», el archivo en una carpeta de cartón, la pausa, la portada y los créditos. |
| `src/70_sonido.js` | El sintetizador del arcade, los efectos y los lechos de ambiente por zona. |
| `src/72_musica.js` | Las canciones (y «La pelea gorda» de los jefes): instrumentos (guitarra surf con trémolo, acordeón, trompeta, flauta, silbato, vibráfono, celesta, batería), una función por canción y el programador que va 0,2 s por delante. El volumen de música y efectos. |
| `src/80_juego.js` | El bucle a pasos fijos de 1/60 s y dos relojes: el de la pelea, que se para, y el del mundo. Fundidos entre zonas, guardado, migas, periódico, patitos y el modo prueba. |

**Modo prueba:**
- `__game()`, `__step(n, 'R atk', 'act')`, `__stepRaw(held, press)`;
- `__ir(zona, x, z)`, `__prg()`;
- `__perf(n)`, `__audioTest()` (todos los efectos y cada canción entera), `__renderAudio(seg, conFx, canción)`.
- Con `DEBUG.teclas`: del 1 al 6, una gota, un chorrito, un nubarrón, granizo, barro y un charco que mira.
- `cine(ESC.leonSale(), fin)` y las demás: cualquier cinemática; `empiezaEncuentro('leon')`: cualquier jefe.
- `pruebas/piloto.js` es el piloto de los bots (esquiva lo avisado, salta lo amarillo, devuelve pelotas y viaja por el mapa).

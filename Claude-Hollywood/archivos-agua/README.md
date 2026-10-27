# Archivos de A.G.U.A. · El primer año de Ramiro Lagos

Un juego para pasear por Almagre: sin mapa del mundo, se sale de una zona por un extremo y se entra en la siguiente. Es la precuela de toda la serie: antes del Doctor Beige, del Barón, de Rejilla y de A.L.M.A. Ramiro es el pato del estanque del parque y lleva la **gabardina clásica**: la beige con fedora.

Todo es código, como en las películas: un HTML, Canvas 2D y WebAudio, sin librerías.

```
python build.py                         # → dist/archivos-agua.html (+ -artifact.html para publicar)
node pruebas/recorrido.js [carpeta]     # el bot juega la partida entera (los ocho días, los jefes, el mapa y los tres secretos) y saca capturas de cada paso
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

### La calle Almagre renovada y todos los sitios de la serie

**La calle Almagre es la renovada** de *Frecuencia Medialuna* y *Un alcalde de copa*: edificios con volumen, escaparates con su tienda y alguien atendiendo, una habitación de verdad detrás de cada ventana (que se encienden de noche), Molienda con su fachada de siempre y el **Hotel Medialuna** con la suya y su neón.

**Se entra como en Molienda: cruzando hacia el edificio de enfrente** (con su paso de cebra). Nada de postes ni carteles que no salen en la serie:
- **en la calle:** el portal de Teo (su estudio), el portal de Fermín (el cuarto B), Molienda y el Hotel Medialuna;
- **en la plaza**, en dos de sus fachadas: el **Teatro Principal** (con su marquesina; detrás, entre bambalinas) y **Brasa y Bruma** (la cocina de Rosa y Teo, de día);
- **más allá de la Ribera, hacia el oeste:** la **Mansión Ulloa**, con el jardín y siete salas (vestíbulo, biblioteca, comedor, salón de música, galería, alcoba y sótano) y sus tres fantasmas, Doña Rosaura, Don Evaristo y Pituca.

**La azotea del Medialuna** está cerrada hasta *Frecuencia Medialuna* («Ahí arriba no sube nadie, cielo. Todavía»): se abre en el episodio, cuando Lola tiene las piezas de la antena, y queda abierta después, con Radio Medialuna y la lavadora secreta.

**Las guaridas de los villanos** salen con candado en la segunda hoja del mapa (K), con el episodio que las abre: la guarida y la Isla Gris del Doctor Beige (*Licencia para graznar*, ya jugable), el cráter del Barón, Ciudad Rejilla (*Frecuencia Medialuna*, ya jugable), la planta 30 de Sinergia, la junta de Rejilla, el balneario de Témpano, la torre de la Planta 99, la bóveda del Pato de Oro y la presa de A.L.M.A. También **la casita de Tito**, que en el primer año aún no ha llegado.

## Los expedientes (un año, de uno en uno)

A.G.U.A. (Agencia Gubernamental de Urgencias Acuáticas) lleva un año sin un solo caso y Rosa teme que la cierren. Los casos de Ramiro llegan repartidos por su primer año, **de uno en uno**: cada expediente es un día. Al cerrarlo hay tiempo libre para pasear por Almagre; cuando se quiera, se **duerme en el estanque** (o se le dice a Rosa) y se arranca la hoja del calendario hasta el siguiente.

**Cada mañana es como un capítulo de la serie:** la hoja del calendario con su fecha, lo que pasa esa mañana en Almagre (Anselmo leyendo el *Eco*, Teo que llega tarde, Iván perseguido por un hidrante, Fermín disfrazado de fantasma que se asusta solo…) y **¡RIIING!**, el teléfono rojo del cuartel: Rosa cuenta el caso y la Tetera da **el equipo del día**.

| | Fecha | Expediente | Qué pasa | Equipo |
|---|---|---|---|---|
| 001 | 14 de marzo | **El recluta** | Una botella le da en la cabeza mientras duerme en el estanque: «Al fondo del estanque. Ahora». Rosa lo recluta («¿Nombre?» «Lagos. Ramiro Lagos.»), la Tetera le viste y le entrena. | — |
| 002 | 2 de abril | **La fuente que llora** | La fuente de la Plaza Mayor se desborda. Severino da fe; del pilón saltan gotas con cara y luego ruge el **León del Caño**. | migas |
| 003 | 9 de mayo | **Los patitos** | Tres patitos escapados: en Molienda, en la playa (con **Olga la Ola**) y en la Ribera. Le siguen en fila y vuelven al estanque. | migas, fedora |
| 004 | 21 de junio | **Goteras en Molienda** | A Valeria le llueve dentro del café: charcos que miran, un nubarrón y **Vaporetta**. Desde entonces, el café es gratis y cura. | fedora, paraguas |
| 005 | 23 de julio | **La sed del Invernadero** | Ola de calor. Alguien riega la Reserva hasta ahogarla: **Doña Regadera**, la de Hortensia de toda la vida. | paraguas, silbato |
| 006 | 14 de septiembre | **El hidrante** | De noche, Iván llama: un hidrante va suelto por la calle Almagre (**Don Hidrante**). | migas, fedora |
| 007 | 31 de octubre | **El telón mojado** | Noche de difuntos en el Teatro Principal: el escenario se inunda y la máscara del telón llora (**Doña Tragedia**). Fermín ha venido «a curarse de espanto». | fedora, paraguas, silbato |
| 008 | 28 de noviembre | **La crecida** | Al atardecer el río sube hasta el prado y trae al **Rey Gotón**. Después, en el cuartel, el final del año. | todo, y **trozos de pan** |

**La pista que lleva a *Agua pasada*:** cada jefe deja una gota grabada (dos arandelas de latón, el silbato de Olga, una etiqueta «Revisada. G.» en Vaporetta, el asa de Doña Regadera, la tapa de Don Hidrante, una entrada de teatro de la fila G) y el Rey Gotón cuenta que su corona se la dio «un señor muy alto, con una gota en el sombrero». Al final, un sobre con un sello de gota que Rosa guarda en el cajón.

**Además:**
- **Seis recortes del *Eco de Almagre*** repartidos por las zonas. El premio es **el periódico con dos agujeros** de *Licencia para graznar*: escondido detrás de él (N), las gotas no le ven.
- **Las herramientas de la Tetera** (I: usar · Q: cambiar), una nueva cada mañana hasta julio (y una más para la crecida), con su cartel:
  - **migas explosivas** (002): ¡PUM! en corro; cinco, y ella las rellena;
  - **la fedora bumerán** (003): Ramiro lanza el sombrero, que sale, da la vuelta y vuelve a su cabeza; pega a la ida y a la vuelta;
  - **el paraguas** (004): mantener I y no le entra nada, ni gotas ni golpes, mientras le dure el aguante (anda despacio y no pega);
  - **el silbato de Olga** (005), afinado por la Tetera: ¡PRRRIT!, las gotas de alrededor se marean (estrellitas) y al jefe se le corta lo que preparaba;
  - **trozos de pan** (008), para la crecida: tres; I y Ramiro se come uno (¡ÑAM!) y recupera 35 de vida. Mientras mastica no se mueve: si le pegan, se le cae el pan. El Rey Gotón sigue igual de duro; Ramiro aguanta más. La Tetera se los repone (y al levantarse en el cuartel). Rosa, que es un pancito de masa madre, lo ve comer en silencio: «Lagos. ¿Usted sabe de qué estoy hecha yo?».

  En cada expediente solo vale **el equipo de esa mañana**, como en la serie. En el tiempo libre y en el modo libre, todas las que tenga.
- **El modo libre**, después del final del año: todas las herramientas y **tres jefes secretos** escondidos en sitios nuevos.
- Desde que es agente, de vez en cuando caen **goteras sueltas** por la calle; cada zona tiene sus visitas.
- **Se cura solo:** si pasan 5 s sin recibir un golpe, la vida sube poco a poco (5 por segundo) hasta el 75 % fuera de las peleas y hasta el 50 % en plena pelea. La barra se pone verde y una muesca marca hasta dónde llegará. Para llenarla del todo, el té de la Tetera o el café de Valeria.
- Si Ramiro cae, despierta en el cuartel con un té con miel.
- **Ayuda al apuntar** (activada de serie; se quita en la portada o en la pausa): con las gotas repartidas un poco más al fondo y un poco más delante, los golpes de Ramiro alcanzan también a las de los carriles de al lado (unos 80 cm de profundidad en vez de 33) sin cambiar de carril, y la que recibe así el golpe se acerca medio carril para que el combo siga entrando. A los jefes no los mueve.

## Los episodios: las películas, jugables

Al acabar el primer año, en el estanque se puede dormir hasta el **episodio** siguiente. Cada uno es una película de la serie, con su prólogo, sus sitios y su villano.

**Episodio 1 · *Licencia para graznar*.**
1. **El prólogo:** el estanque a las 23:47. Dos becarios cruzan el parque con un vecino gris («¿Y ese pato?» «Es un pato. Los patos no ven nada»). Ramiro se hunde y sale con gabardina: «Esto huele a sinergia». En el cuartel, Rosa y la Tetera.
2. **La calle, al amanecer:** detrás del periódico, delante de Molienda. Iván saluda al «señor periódico»; la furgoneta de Sinergia le deja gris. Pelea con los **becarios** (cajas de cartón con corbata: no se parten ni se funden). Ramiro se agarra al parachoques.
3. **La Isla Gris:** el muelle lleno de becarios y una caja de Sinergia con dos ranuras, del tamaño de un pato.
4. **La guarida, dentro de la caja:** un becario da la bienvenida («Aquí no se ríe»); la baldosa equivocada; **la gelatina de lima** y el monólogo del Doctor («Su plan tiene un fallo.» «¿Cuál?» «Es aburridísimo.» «¡Exacto!»). A golpes se revienta la gelatina; suena la alarma («¡Rellene el formulario de fuga!»).
5. **El Doctor Beige** (jefe): grapas en abanico, **el Rayo Sinergia** (si toca, Ramiro se queda gris un rato: lento y sin poder pegar), embestida con los cajones (y se le atascan: «¡Mi... ergonomía!»), Grapita como bumerán y, en la fase 2, una reunión de becarios.
6. **La consola:** la palanca devuelve el color a los vecinos con el rayo en arcoíris; el botón que dice NO PULSAR; el paraguas, la isla que estalla y el Doctor que sale volando («¡Wiii!»). El epílogo, en el estanque: «Anoche soñé que era minimalista».

Al acabar: la Isla Gris y la guarida en el mapa. Si Ramiro cae en la isla o en la guarida, se levanta allí mismo. Y en Almagre empieza a llover...

**Episodio 2 · *Frecuencia Medialuna*.** La película es la primera historia triste de Almagre y no tiene villano: aquí Ramiro echa una mano.
1. **El prólogo:** Ciudad Rejilla bajo la lluvia, a las 23:58; la cabina de Radio Chicle («¡Holiii, Rejilla!»), el contador de oyentes en cero y el becario: «Reestructuración. Nadie la escucha». El autobús «hasta donde llegue» (3,40 en monedas). Almagre a las 6:10: el contenedor («Hola, preciosa. ¿También te tiraron?») y Doña Paz: «Aquí nadie se queda en la calle». En el cuartel: lleva una semana lloviendo.
2. **La semana de lluvia:** en la calle, la plaza, el parque, la Ribera, la playa y la azotea llueve de verdad.
3. **Las tres piezas de la antena:** el cobre de **Teo** («...Yo soy de cobre»), la válvula de repuesto de Vaporetta en **Molienda** (tras unas goteras) y la antena de conejo de la tele de **Fermín** («a lo mejor me viene bien una semana sin sustos»). Con dos, la calle se llena de nubarrones.
4. **El tejado:** Lola suelda y la antena sube (la barra rosa y el objetivo dicen cuánto lleva). Las gotas van a por el soldador: si llega una, **¡PUF!** y la antena baja. Las oleadas no paran hasta que está montada.
5. **Doña Borrasca** (jefe): el nubarrón de toda la semana, «siete días lloviendo y nadie la mira». Rayos en círculos rojos (fuera de ellos, o el paraguas) y, después, se queda **sin chispa** y baja: ahí. Chaparrón a lo ancho del tejado (de lado), granizo en arco, un golpe de viento que empuja y, en la fase 2, más nubarrones. Al final, pequeñita: «Plic». Lola: «Pues la primera canción va para ti».
6. **La primera emisión:** «Hola... ¿Almagre? Esto es Radio Medialuna, en el 88.8. Desde un tejado». El contador sube a uno y suena el teléfono: «Te escucho, mija. Ponme algo bonito». Almagre escucha (Molienda, el estanque, el hotel completo «por primera vez en veinte años»), el neón RADIO MEDIALUNA 88.8 con fuegos artificiales y, en Rejilla, el becario: «...Temazo».

Al acabar: la azotea queda abierta, con la antena y Lola en el 88.8; el hotel luce su neón; y la lavadora (el jefe secreto) ya tiembla.

## Los jefes

Uno por expediente, todos nuevos (ninguno es del lore de la serie), y tres secretos. Casi siempre están acorazados: el golpe entra al 12 %, con su «¡CLONK!». Cada uno tiene un momento de flojera que se aprende, y entonces la barra parpadea y dice **¡AHORA!**. A media vida pasan a la fase 2. Todo lo que hace daño se avisa antes en el suelo: en rojo, apártate; en amarillo, salta.

| Jefe | Dónde | Qué hace | Cuándo se le pega |
|---|---|---|---|
| **El León del Caño** · «Escupe más que habla» | La plaza | Un chorro a ras de suelo (cambia de carril), bolas de agua en arco y, en la fase 2, llama a sus gotas. | Después del chorro se atraganta: ¡COF! ¡COF! |
| **Olga la Ola** · «Socorrista. Nadie sabe de quién» | La playa | Pita y manda una ola por la arena (se salta); tira pelotas de playa; se alza y rompe encima. | Tendida en la arena después de romper, o mareada si le devuelves una pelota de un golpe. |
| **Vaporetta** · «Cafetera exprés. Muy exprés» | Molienda | Vapor por delante (ni saltando: apártate o ponte detrás), tazas que dejan charcos de café que frenan y, en la fase 2, embestidas. | Sin presión después del vapor; atontada después de chocar con la pared. |
| **Don Hidrante** · «Treinta años sin un incendio» | La calle, de noche | Pisa tres veces y embiste (cambia de carril o sáltalo en el último momento), géiseres bajo los pies y, en la fase 2, gira con las dos bocas. | Destapado después de la embestida o del giro. |
| **Doña Regadera** · «Riega con todo su cariño» | La Reserva | Chorro a lo hondo del Invernadero, aspersor (gotas en arco por todas partes) y brotes; en la fase 2, el chorro también de lado. | Se queda seca después del chorro: «¡GLU... VACÍA!» |
| **Doña Tragedia** · «Llora en cada función» | El Teatro Principal | Llora a mares (lágrimas en arco), manda una ola por el escenario (se salta) y deja caer el telón donde está Ramiro (apártate de lado). | Después de la ola se le escapa la risa y es Comedia un rato: «¡JA, JA, JA!» |
| **El Rey Gotón** · «Su corona es una chapa» | La Ribera, en la crecida | Pisotón real con dos ondas (se saltan), remolino que arrastra hacia el río, la corona como bumerán y súbditos de barro. | Cuando se le cae la corona: «¡MI CORONA!» |

**Los jefes secretos** (solo en el modo libre; antes, mirarlos solo da una pista):

| Jefe | Dónde | Cómo se encuentra | Cuándo se le pega |
|---|---|---|---|
| **La bañera de patas** · «Cien años sin vaciarse» | El sótano de la Mansión Ulloa | «Mirar la bañera» (Don Evaristo ya avisó). Embiste hasta la pared, remolino de desagüe, pompas, el grifo. | Atascada contra la pared: se le sale el tapón |
| **La lavadora del Medialuna** · «Programa largo, muy largo» | La azotea del hotel | «Abrir la lavadora». Centrifuga persiguiendo, tira calcetines, hace espuma bajo los pies y un calcetín bumerán. | Mareada al acabar el centrifugado: «¡FIN DEL PROGRAMA!» |
| **La olla exprés** · «Dos estrellas. Una, suya» | La cocina de Brasa y Bruma | «Destapar la olla» (Teo no la toca nunca). Pita y suelta vapor, tira la tapa como un bumerán, escupe sopa y embiste. | Sin presión después del pitido |

Los cinco nuevos comparten un juego de golpes (`MOV` en `src/36_jefes_nuevos.js`: chorro, arcos, ola, embestida, giro, géiseres, remolino, bumerán, telón y llamada); cada jefe dice cuáles usa en cada fase y en qué estado se queda flojo.

Su música es «La pelea gorda»: un ostinato que sube por cromatismos, órgano a golpes y, en la segunda parte, el riff de Ramiro. Si Ramiro cae, despierta en el cuartel y el jefe le espera en su sitio.

## Las cinemáticas

Todas en el motor del juego, con franjas negras, subtítulos con retrato y voz, carteles de presentación y, sobre todo, chistes:
- **La intro:** Ramiro duerme en el estanque; una botella le da en la cabeza; Anselmo opina que «será el reciclaje».
- **El equipo:** la Tetera le viste: la gabardina, la fedora que cae del techo y unas gafas de sol que Rosa no aprueba («Eso es de otra agencia»).
- **Cada jefe** se presenta con su cartel y cae con su chiste: el León escupe la arandela, Olga permite el baño «con manguitos», Vaporetta hace un capuchino con un pato en la espuma (y a Ramiro le queda bigote), Don Hidrante consigue trabajo regando las macetas de Iván y el Rey Gotón pide quedarse la corona.
- **Cada mañana** (desde el 002): la hoja del calendario, Almagre esa mañana y el teléfono rojo, con la herramienta nueva si la hay.
- **El final del año:** una tarta de pan, «Lagos. Ramiro Lagos.» (ocho expedientes) y la carta que Rosa guarda en el cajón.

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
| La Mansión Ulloa | El vals de los Ulloa: órgano, celesta y un theremin (3/4) |
| La Isla Gris | El tema de Ramiro, en menor, con trémolo y olas |
| La guarida de Sinergia | Música de espera de Sinergia S.A.: vibráfono de ascensor y un fax |
| Radio Chicle y el tejado (episodio 2) | «Chicle», el pop de Lola: 132 BPM en sol mayor, bombo a negras, palmas y el gancho en pulso |
| Radio Medialuna | «Medialuna»: el mismo gancho, más lento y cálido, en caja de música con palmas y escobillas |
| El Teatro Principal | Obertura de music hall: tuba, metales y trompeta |
| Brasa y Bruma | Tarantela de los fogones: acordeón y pandereta (6/8) |
| El estudio de Teo, el cuarto B, el hotel | Lo-fi de andar por casa |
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
| I | usar la herramienta (el paraguas: mantener) · N: periódico |
| Q | cambiar de herramienta |
| M | el mapa de las tuberías (viaje rápido); K, en el mapa: las guaridas |
| Tab | el archivo de expedientes |
| P / Esc | pausa, mandos y volumen (y saltar una cinemática) |

También se juega con mando (A salto, X golpe, B giro, Y hablar, RB herramienta, LT cambiarla, LB mapa, Select archivo) y en el móvil, con cruceta y botones.

Si se deja a Ramiro quieto un rato, piensa en voz alta. Fuera de las peleas pasea tranquilo; solo pone cara de pocos amigos cuando hay gotas.

La partida se guarda sola en el navegador al cambiar de zona y al cerrar un expediente. En la portada se elige **Continuar**.

## Cómo está hecho

Se concatenan, sin tocarlos:
- el núcleo;
- el motor de escenarios (sin el reproductor de películas ni el reencuadre vertical);
- el elenco y las marcas;
- las zonas de arriba;
- las Gotas de *Agua pasada* y las poses de *Cuac-fu*.

`build.py` falla si un nombre se declara dos veces. Los decorados de *¡Tiembla, Fermín!* (la mansión) y el vestíbulo de *Frecuencia Medialuna*, que se llaman igual que otros, van cada uno en su propio ámbito (`ULLOA`, `MEDIALUNA`) y solo sale lo que se exporta.

| Archivo | Qué hace |
|---|---|
| `src/10_zonas.js` | La tabla de zonas:<ul><li>la franja donde se anda y lo que la bloquea (la fuente, la mesa del laboratorio);</li><li>la cámara de cada una (en la playa, sobre el paseo, para que la barandilla no tape la arena);</li><li>los bordes y las puertas, el ambiente y la música.</li></ul>El parque no tiene gancho de personajes: se meten en su lista de profundidad antes de llamarlo. |
| `src/12_lugares.js` | Los lugares de la serie: cada decorado como zona (con cámara a una z fija, la del teatro, o que sigue a Ramiro, la del jardín de la mansión, y el suelo alto de las tablas), pintados la primera vez que se entra, los postes y las salidas, la gente y las guaridas con candado. Las salas de la mansión van en su propio ámbito (`adaptadores/ulloa.js`). |
| `src/15_sprites.js` | Los sprites del arcade: Ramiro con las poses de Cuac-fu y la gabardina clásica, los patitos y las Gotas. Pivote en lo pintado, sombra cuadrada. |
| `src/20_ramiro.js` · `40_combate.js` | Los verbos y los golpes del arcade de *Agua pasada*. Paseando sin gotas a la vista, Ramiro anda un 45 % más ligero; en el barro, a la mitad. |
| `src/36_jefes_nuevos.js` · `62_secretos.js` | Doña Regadera, Doña Tragedia y los tres secretos, con el juego de golpes común; sus cinemáticas y dónde se esconden los secretos. |
| `src/42_herramientas.js` | Las herramientas de la Tetera, el equipo de cada misión y su sitio en el HUD. |
| `src/77_episodios.js` | Los episodios: *Licencia para graznar* entero (sus sitios, sus encuentros con becarios, la gelatina, el Doctor Beige y sus cinemáticas). |
| `src/78_medialuna.js` | El episodio 2, *Frecuencia Medialuna*: Ciudad Rejilla y la cabina de Radio Chicle (solo en cinemáticas), la lluvia de la semana, las piezas de la antena, la defensa del tejado (un encuentro con «hasta»), Doña Borrasca, la emisión y las dos canciones de Lola. |
| `src/61_dias.js` | El calendario: la hoja de cada fecha, las mañanas y dormir hasta el siguiente expediente. |
| `src/35_jefes.js` | Los cinco primeros jefes: sus sprites pintados a mano en cuadrícula, sus ataques, los peligros avisados en el suelo (que también lee el bot), las bolas en arco y la barra de vida. |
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

# El Juramento Roto · la trilogía del Cine de Almagre

Remake de la serie «El Juramento Roto» con el estilo de Almagre: mapas 3D de Escenarios, personajes pixel del elenco y sonido 100 % sintetizado.
Las tres películas se proyectan en el **Teatro Principal**: el alcalde Próspero inaugura allí el **Cine de Almagre**, corta la cinta roja y todo el pueblo ve la primera película. Las otras dos son la segunda y la tercera función.

Todo es original: personajes, casas, hechizos, escuela y mundo. De la serie antigua se conservan la forma de la historia (un juramento de niños, una traición, una deuda y un perdón) y sus motivos: el hilo rojo, el farol del porche y la carta medio quemada.

## El mundo de dentro de la película

- **Velas magas.** Cada mago es una vela y su magia es su llama. El color de la llama dice su casa. La varita flota a su lado.
- **El juramento de cera.**
  - De niños, tres velas dejan caer una gota de su cera en el mismo dedal.
  - Las tres gotas se funden y aparece un hilo rojo que las une por la base.
  - Juran: «Nada nos apagará.»
- **La Academia Cirial.** Es un castillo sobre un islote en medio del Lago Pabilero. Sus torres son velas gigantes de piedra con llamas eternas.
- **Las casas** (sus estandartes y sellos son originales):

  | Casa | Colores | Llama | Virtud |
  |---|---|---|---|
  | Brasa | rojo y oro | naranja | valor |
  | Cobalto | azul y bronce | azul | ingenio |
  | Verdín | verde y plata | verde (el cobre arde verde) | astucia |
  | Ámbar | amarillo y negro | amarilla | lealtad |

- **La Prueba del Fanal.**
  - Al final del segundo curso, cada alumno mete su llama en el **Gran Fanal** del salón.
  - El Fanal enseña su color verdadero, y si cambia, el alumno cambia de casa.
- **El Torneo de Chispas.** Duelos uno contra uno. Quien gana es la **Primera Llama**.
- **Hechizos:**
  - **¡Chispazo!** aturde.
  - **¡Suelta!** desarma.
  - **¡Muralla!** levanta un escudo de celdas.
  - **¡Alumbra!** da luz.
  - **El Soplo Negro** es el hechizo prohibido: un viento negro y verde que apaga una llama para siempre.
- **Los Apagadores** son la guardia del Consejo de la Mecha: velas grises con el cono de apagar por casco.

## Personajes (elenco: `personajes/src/elenco.js`)

| Id | Nombre | Qué es | Casa | Rasgo |
|---|---|---|---|---|
| `candela` | Candela Rojas | vela gruesa carmesí; llama salvaje de tres lenguas | Brasa | salta antes de mirar |
| `lucio` | Lucio Velarde | cirio alto azul en candelero de bronce; llama lisa echada hacia atrás | Cobalto | quiere ser la Primera Llama |
| `pabilo` | Pábilo | velita marfil con el pábilo torcido; llama pequeña | Brasa → Verdín | callado; observa |
| `ofelia` | Ofelia Lacre | vela de lacre verde, melena de cera rubia platino por un lado, aros de plata, cabeza ladeada | Verdín | fría por fuera, cálida por dentro |
| `cirila` | Doña Cirila Mayoral | cirio de iglesia con goterones y gafas; llama de oro | directora | — |
| `apagador` | los Apagadores | velas grises con cono | guardia | — |
| `vela1`…`vela8` | alumnos | formas y ceras distintas | las cuatro | — |

De pequeños (`nino: true`) son velitas de cumpleaños con espiral.
Opciones de cuadro:
- `flame`: casa, `'oro'`, `'negro'` u `'off'`; con `fk` para el tamaño y `fl` para el parpadeo;
- `smoke`, `thread`, `gold`, `ribbon`, `mark`, `scarf`;
- expresiones: `angry`, `hurt`, `smirk` y `lidded`.

## Decorados (`juramento-almagre/comun/`)
- **Porche de Velilla** (`drawPorche`): la casa de Candela de niña, con su farol. Admite nieve, abandono, primavera y luna.
- **Lago Pabilero y la Academia** (`drawLago`): el castillo de torres-vela, las barcas con farol y la roca de Ofelia.
- **Patio de Cirial** (`drawPatio`): claustro con antorchas-vela, la Torre Mayor, la pista de duelo y estandartes. Admite nieve, lluvia y noche.
- **Gran Salón** (`drawSalon`): el Gran Fanal, las mesas, la chimenea y el tablón del Torneo. El modo `biblioteca` muestra estanterías y un pupitre.
- **Torre del Este** (`drawTorre`): azotea almenada, otras torres-vela y el lago muy abajo. Admite lluvia, tormenta y luna.
- **El Cine de Almagre** (`30_cine.js`), sobre el Teatro Principal: la pantalla, el haz del proyector, la cinta, las tijeras, las palomitas, lo proyectado y las bandas de la película.

## Episodio I · El Juramento Roto · guion por tiempos (6:34)
El cine (0:00–0:42):
- **0:00** Sábado, 19:30, en el Teatro Principal. Los vecinos entran. En la pantalla se lee «CINE DE ALMAGRE · GRAN ESTRENO». Una cinta roja cruza el escenario.
- **0:08** Contraplano de la sala: Tito con su cubo de palomitas, Pipa, Bruno y todo Almagre.
- **0:14** Próspero sale con unas tijeras gigantes: «¡Vecinos! Hoy este teatro estrena algo nuevo: ¡su primer cine!»
- **0:22** «¡Queda inaugurado el Cine de Almagre!» Corta la cinta: confeti y aplausos.
- **0:28** «Y para estrenarlo… ¡una de magos!»
- **0:31** Se apaga la sala, se enciende el proyector y empieza la cuenta atrás: 3, 2, 1.
- **0:38** La cámara entra en la pantalla y aparece el título.

La película (con bandas negras y el parpadeo del proyector):

**Prólogo y la niñez**
- **0:42** Prólogo. Tres gotas de cera (roja, azul y marfil) caen en un dedal y se funden. Nace un hilo rojo. Título.
- **0:52** Velilla, seis inviernos antes. Es de noche en el porche, con el farol encendido. Lucio, subido al banco: «Juremos algo. Algo de verdad.» Candela salta la barandilla: «¡Un juramento de cera!» Pábilo, en los escalones con su libro: «Eso es para siempre.» Lucio: «Por eso.» Las tres gotas caen en el dedal, el hilo rojo los ata y juran: «Nada… nos… apagará.» El farol se aviva.

**La Academia**
- **1:20** Seis años después, en la Academia Cirial. Las barcas con farol cruzan el lago al atardecer. Candela: «¡Mirad! ¡Las torres son velas!» Lucio: «Algún día, una llevará mi nombre.» En la orilla, Ofelia los mira sola desde su roca.
- **1:40** El patio en otoño. Candela lanza chispas y Lucio presume. Pábilo escribe en un cuaderno (inserto: «Candela», muchas veces, con llamitas dibujadas). Lucio lo ve. «¿Qué escribes?» «Nada.» Lucio, para sí: «…Ya veo.»

**La mentira**
- **2:02** En el Gran Salón, Doña Cirila anuncia el Torneo de Chispas: «Quien gane será la Primera Llama.» Candela se apunta en el tablón. Esa noche, una luz azul tacha su nombre.
- **2:20** Por la mañana, Candela: «¿¡Quién ha tachado mi nombre!?» Lucio: «Fue Pábilo. Dice que tu llama es un peligro.» Después, a Pábilo: «Candela leyó tu cuaderno en voz alta. Toda la sala común se rió.» La llama de Pábilo se encoge. Candela le da la espalda.
- **2:38** La chimenea, de noche. Candela quema las cartas «Para Candela» de Pábilo. Cuando se va, Ofelia saca una medio quemada de la ceniza y la guarda.

**Pábilo y Ofelia**
- **2:56** La torre bajo la lluvia. Pábilo está solo y su llama casi se apaga. En la puerta asoma una luz verde y desaparece.
- **3:12** La biblioteca. En su pupitre hay un libro sin firma, «El arte del escudo», con una cinta verde de marcapáginas. Pábilo la ata a su varita.
- **3:26** El patio nevado. Ofelia: «Así no. Te escondes detrás del escudo.» Entrenan con ¡Muralla! y ¡Suelta! «¿Por qué me ayudas?» «…Porque mirar desde lejos cansa.» La base de la llama de Pábilo verdea. Lucio los mira desde los arcos.
- **3:52** La Prueba del Fanal. Cirila: «Que cada llama diga su color verdadero.» La llama de Pábilo estalla en verde: «¡VERDÍN!» Contraplano del cine: «¡Ooooh!», y a Tito se le caen las palomitas.

**La traición y el duelo**
- **4:12** La final del Torneo, de día. Candela anima a Lucio y le sopla su truco. Lucio gana. Cirila: «¡Lucio Velarde, Primera Llama!» Candela: «Lo ganamos juntos.» Lucio: «¿Juntos? Solo eras conveniente.» Le sopla la llama y deja humo y silencio.
- **4:32** El duelo, de noche en el patio. Candela: «¡Velarde! Aquí. Ahora.» Chispazos y un choque de rayos azul contra rojo a cámara lenta. Lucio, acorralado: «¡Soplo Negro!» Contraplano: Fermín se tapa los ojos. Ofelia salta en medio con «¡Muralla!» y Pábilo grita «¡Suelta!». La varita de Lucio vuela y se parte. Llega Cirila con los Apagadores: «El Soplo Negro está prohibido. Aquí y en todas partes.» Se llevan a Lucio.
- **5:18** Después. Candela: «Pábilo, yo…» Él se da la vuelta y se va con Ofelia.

**El final**
- **5:36** Epílogo junto a la chimenea apagada. Una carta medio quemada cae junto a Candela y una luz verde se aleja por la puerta. Inserto: «Nunca fui yo. Fue Lucio. —P.» Candela abre los ojos. El hilo rojo brilla en su base y se pierde en la oscuridad hacia dos lados. Rótulo: «Un juramento de cera no se rompe sin cobrar su precio.»
- **6:02** «Continuará… Episodio II · La Deuda de Cera.»

El cine otra vez (6:12–6:34):
- Se encienden las luces. Pipa: «¿¡Continuará!?»
- Tito, llorando con las palomitas: «¿Y la carta? ¿La va a leer?»
- Ramiro: «Cuac.»
- Próspero: «¡La segunda parte, el sábado que viene!» Aplausos.

## Episodio II · La Deuda de Cera (esqueleto)
Regla nueva: con cada luna llena el hilo se aprieta y las llamas de los tres se apagan. Además, el hilo devuelve todo hechizo que uno lance contra otro de los tres.

1. Lucio en una celda de los Apagadores, sin varita. Prueba una chispa y el hilo le quema la base. Recuerda un libro.
2. En la torre, el escudo de Pábilo se apaga con la luna. Ofelia reconoce el hilo: «Lo vi en los libros de mi familia.»
3. Candela no puede encender ni una vela. Saca la carta.
4. En el patio nevado, Candela le da la carta a Pábilo: «Sé que no fuiste tú.» Él: «Lo supiste tarde.» Ella le toca la base, los hilos estallan en rojo y una tercera hebra se pierde en la oscuridad.
5. En la Casa Lacre, con fuego verde, está el libro de los pactos: «Solo se desata donde se juró, con los tres presentes y el agravio perdonado. O cuando uno de los tres se apague para siempre.»
6. La fuga. Lucio roba la varita de un Apagador: «Si uno se apaga, los otros quedan libres. Y yo no pienso ser el que se apague.»
7. En la orilla al amanecer, Ofelia se sienta por fin junto a Pábilo en su roca: «No lo hagas por ellos. Hazlo por ti.»
8. En el porche abandonado y nevado de Velilla, Candela enciende el farol y los fantasmas de los tres niños vuelven a jurar. Lucio: «Llegáis tarde. Como siempre.» Sale la luna y se forma un triángulo de hilo rojo.
9. Duelo a tres bandas en el que cada hechizo hiere también a quien lo lanza. Lucio lanza el Soplo Negro contra Candela, Pábilo se interpone, el hilo atrapa la maldición y la revienta contra el cielo, y el farol estalla.
10. La elección. Pábilo perdona a Candela y su hilo se deshace en luciérnagas de oro. A Lucio no. Ofelia ata su cinta verde sobre el hilo de Pábilo. Lucio desaparece, pero su hilo sigue tenso en la oscuridad.
11. Epílogo. Lucio está en un páramo con dos hilos todavía rojos. «Una deuda de cera siempre encuentra quién la pague.» Continuará: Episodio III · La Última Luna.

## Episodio III · La Última Luna (esqueleto)
- **La regla.** El Soplo Negro quedó atrapado dentro del hilo como una vena verde. No puede apagar a uno de los tres, así que busca a quien está atado al pacto sin ser de los tres: Ofelia, por la cinta. El plazo es de tres lunas.
- **Primera luna.**
  - En la sala común de Verdín, bajo el lago, a Pábilo le duele y Ofelia esconde una marca roja.
  - Candela lee sobre pactos.
  - Lucio, en una ruina del páramo, ve en una visión la vena buscando a Ofelia.
- **Segunda luna.**
  - Ofelia cae en el patio nevado. Candela: «Busca a quien no pertenece al pacto.» Ofelia: «Lo sé. Desde la primera luna.»
  - Llega la carta de Lucio: «En la última luna, en el porche. Los tres. O ella pagará por todos.» Pábilo la quema, y esta vez no hay nada que rescatar.
  - Candela y Pábilo, del mismo lado por primera vez, entrenan con Ofelia el escudo doble.
  - La víspera, en la torre: «Fría por fuera, ¿recuerdas?» «Cálida por dentro.»
- **La última luna.**
  - En el porche nevado, Lucio dice que la maldición quiere a Ofelia. Sale la luna verde y Ofelia cae.
  - Candela agarra el hilo y atrae la maldición. Como no puede apagarla, le quita la magia: su llama se va en motas de oro.
  - Pábilo se arrodilla ante Lucio: «Te perdono.» «¿Por qué?» «Porque ella vale más que mi rencor.» Los hilos se vuelven oro y se deshacen, y la maldición sube a la luna.
  - Lucio, por primera vez, no huye.
- **Epílogo en primavera.**
  - Candela enciende el farol con una cerilla, y la cerilla le enciende también el pábilo: es una llama pequeña y sin magia, pero suya.
  - Los tres se sientan juntos. No queda hilo rojo, solo una cinta verde atada por elección.
  - «Fin.»

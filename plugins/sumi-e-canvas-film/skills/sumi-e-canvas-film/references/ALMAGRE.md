# Almagre: zonas compartidas y la temporada

Léelo solo si la película pasa en Almagre o reutiliza un decorado. Antes de pintar uno nuevo, busca aquí si ya existe.

Almagre es el mundo recurrente de la serie de YouTube (Almagre Studios). Sus sitios se reutilizan de película en película, así que **antes de pintar un decorado nuevo busca si ya existe**.

**Zonas compartidas** (`mapas/src/`, también en la plantilla en `motor/mapas/`), con su planta en cm en la cabecera y opciones de estado (`ren`, `night`, `hour`, `snow`, `tide`, `flood`…). Detalle completo en `ESCENARIOS.md`, «Zonas compartidas de Almagre»:
- la Plaza Mayor y el Ayuntamiento (`drawPlaza`);
- la playa (`drawPlaya`);
- la Reserva Natural del Invernadero (`drawReserva`);
- el Teatro Principal, la platea y los bastidores (`drawTeatro`, `drawPlatea`, `drawBastidores`);
- la Ribera y la casita de Tito (`drawRibera`, `drawCasita`).

Banco para verlas sin película: `python mapas/build.py` (`?zona=plaza|playa|reserva|teatro|platea|ribera|casita`, `?ren=`, `?noche=`).

**La temporada 1 y lo que vino después, en orden** (en el repo `Claude-Hollywood/`, cada película en su carpeta con `GUION.md`; lo que estrena cada una se toma prestado desde su `src/`):

| # | Película | Sitios que estrena (carpeta) |
|---|---|---|
| 1 | *Entre el Vapor y el Bit* | el estudio de Teo, la calle Almagre, Molienda, el parque y el Invernadero, la cocina Brasa y Bruma (`vapor-y-bit/`) |
| 2 | *¡Tiembla, Fermín!* | la Mansión Ulloa por dentro y por fuera (`tiembla-fermin/`) |
| 3 | *¿Para llevar?* | Molienda Reserva (`para-llevar/`) |
| 4 | *Licencia para graznar* (Ramiro 1) | el cuartel de A.G.U.A., la guarida del Doctor Beige, la isla (`graznar/`) |
| 5 | *Frecuencia Medialuna* | Ciudad Rejilla, la cabina de radio, la azotea, el hotel (`medialuna/`) |
| 6 | *Un alcalde de copa* | la Plaza Mayor, la playa y la Reserva como zonas compartidas (`alcalde/`, `mapas/`) |
| 7 | *Solo se nada dos veces* (Ramiro 2) | el cráter y la guarida del Barón Secamanos (`nada-dos-veces/`) |
| 8 | *¡Tic, tac, talento!* | el Teatro Principal (`tictac/`, `mapas/`) |
| 9 | *Algo que traer* | la Ribera y la casita de Tito (`algo-que-traer/`, `mapas/`) |
| 10 | *El Juramento Roto en el Cine de Almagre* (I, II y III) | la Academia Cirial: porche, lago, patio, salón, torre, celda, páramo, sala común (`juramento-almagre/comun/`) |
| 11 | *¡Corten!* | el rodaje y el cine mudo (`corten/`) |
| 12 | *Fermín, sin sustos* | el 4.º B, Rejilla de día y en el apagón, la oficina de Sinergia, el piso cápsula (`sin-sustos/`) |
| 13 | *Desde Rejilla con amor* (Ramiro 3) | la Torre Sinergia: la Junta, el vestíbulo, la copistería, el tejado (`desde-rejilla/`) |
| 14 | *Al servicio secreto del estanque* (Ramiro 4) | el estanque helado, el Pico Nevado, el balneario de hielo (`servicio-secreto/`) |
| 15 | *Planta 99* (Ramiro 5, vertical) | la Torre Vértigo y el hueco del ascensor (`planta-99/`) |
| 16 | *Almagre Studios* (la presentación del canal) | Severino abre el telón del Teatro Principal y sale el reparto por géneros (`presentacion/`, `mapas/`) |
| 17 | *Solo las puntas* (especial) | la calle Los Rizos y la Peluquería Nack, en Cerro Navia (Santiago de Chile) (`solo-las-puntas/`) |
| 18 | *El Pato de Oro* (Ramiro 6) | la bóveda de Don Caudal bajo Rejilla (`pato-de-oro/`) |
| 19 | *¡A la playa!* | la marea en la playa compartida, los castillos (`a-la-playa/`) |
| 20 | *Agua pasada* (Ramiro 7, final de temporada) | la presa, el dique, el archivo, A.L.M.A., el calabozo (`agua-pasada/`) |
| 21 | *Cuac-fu* (short vertical) | el dojo de la cascada (`cuac-fu/`) |
| 22 | *¿Truco o pato?* (especial de la Noche de Ánimas) | la plaza de noche con los puestos, la Mansión Ulloa por su ámbito, la jaula de Rosa por dentro (`truco-o-pato/`) |
| 23 | *¡Protesto!* (el primer juicio de Almagre) | la sala de plenos del Ayuntamiento, con plano y contraplano (`protesto/`) |
| 24 | *De molde* (la imprenta de Almagre) | la imprenta por dentro, la Calle de Molde y Villapliego; la playa con olas y Radio Medialuna en la plaza (`de-molde/`) |
| 25 | *Gotea otro día* (Ramiro 8) | la copistería con la prensa robada, A.L.M.A. con sus goteras y la Gota espía (`gotea-otro-dia/`) |
| 26 | *El pato que me amó* (Ramiro 9) | la cabina de Teléfonos de Almagre, la terraza y la sala de Brasa y Bruma en una película, Doña Clavija (`el-pato-que-me-amo/`) |
| 27 | *Las goteras son eternas* (Ramiro 10) | A.L.M.A. en llamas, el estanque de diciembre con la cúpula del cuartel, el búnker de la Planta −50 y sus salas (`goteras-eternas/`) |
| 28 | *Vive y deja arder* (Ramiro 11, el primer jefe de fuego) | el Octavo y el Incendio, el árbol de Navidad de la plaza, la Feria del Regalo, las velas de Nochebuena, la llama piloto (`vive-y-deja-arder/`) |
| 29 | *Las burbujas son eternas* (Ramiro 12, Nochevieja) | el Conde Burbuja y sus burbujas, el Club de la planta 100, el cielo de Nochevieja sobre Almagre, la cubierta del Gran Sifón y el dirigible (`las-burbujas-son-eternas/`) |
| 30 | *Roscón Royale* (Ramiro 13, Reyes) | el Cuarto Rey (una figurita de 15 cm) y la cuarta silla que anda, el roscón de tres metros, la esfera del reloj de la torre de noche, la plaza con decretos, cajoneras y cuadrícula, 1962 en sepia (`roscon-royale/`) |
| 31 | *El mañana nunca muere* (Ramiro 14: la de Lina) | Rejilla sin jefe: el reloj de fichar y su cola, la planta 30 sellando al compás, el autobús de la línea 7 por dentro, la Torre Sinergia por fuera soltando tres mil aviones de papel, la 48 (Alba) (`el-manana-nunca-muere/`) |
| 32 | *Solo para tus votos* (Ramiro 15) | Las primeras elecciones de Rejilla: la Copia plastificada (una cartulina rígida que anda de esquina a esquina), la visión de copia, la plastificadora, Blas, y toda la utilería electoral (papeleta, formularios, sellos, carteles, la pizarra del recuento); Madame Dúplex girándose sola según la cara que habla (`solo-para-tus-votos/`) |
| 33 | *Operación Tóner* (Ramiro 16) | Ramiro contra su copia plastificada: la Copia que se reimprime con la postura que acaba de ver (barra de escáner) y devuelve el mismo golpe, el cuac-fu de Ramiro, el marcador de juego de lucha, y todo lo plastificado (tarjetas, fotos de plantas, la ventana, la flor, el avión de papel); la lluvia de Rejilla con charco y reflejo; una tabla de instantes de la música con el duelo en rejilla de compases (`operacion-toner/`) |
| 34 | *Un pato nunca es suficiente* (Ramiro 17, Martes de Carnaval) | La Plaza Mayor vestida de fiesta a cuatro horas del día (`plazaCV`: papel picado, confeti, farolillos, puesto, charanga, tablado), un disfraz que le vale a cualquier personaje del elenco (`disfrazCV`: fedora de cartón y pico de cartulina), la visión de la Copia en letreros (`visionCV`), el número del espejo (`espejoCV`), el parque del estanque y la cocina envueltos para pintar personajes por profundidad; una charanga de 8 bits que se acerca y se aleja según el lugar (`un-pato-nunca-es-suficiente/`) |
| 35 | *Nunca digas cuac jamás* (Ramiro 18, San Valentín) | Una máquina de escribir que es la percusión de la película: la hoja en pantalla se teclea letra a letra contra una tabla con un instante por carácter (`hojaPantNC`, `SON_NC`), también en títulos y cartel; el registro de un personaje como fichas que suben (`registroNC`, `cuentaNC`) y sus decisiones como letreros (`registrarNC`, `conjugaNC`); una mesa con mantel hasta el suelo y un apuntador debajo (`mesaFondoNC`, `apuntaNC`); la plaza, A.L.M.A. y la terraza envueltas con horas; un silencio de diez segundos con solo el mar (`nunca-digas-cuac-jamas/`) |
| 36 | *Sin tiempo para marchitarse* (Ramiro 19, el clavel de Rejilla) | Un mundo en gris donde solo tiene color lo que cambia: cada decorado pinta en gris y repinta encima, en el acto, lo que le pasan en `color(put_)`, y los personajes se llaman dos veces con `capa` (`cienMT`, `treintaMT`, `paradaMT`); una ventana plastificada con un agujerito que gotea al ritmo de la música, una esquina que el calor levanta y un chorro de lluvia; una fotocopia que hace de canalón (`copiaMT` con `canal`); un vaso que se llena con el sonido (`sonNivelMT`); una circular que se tacha, se corrige a boli, se firma y se sella, y que también es títulos y cartel (`circularPantMT`) (`sin-tiempo-para-marchitarse/`) |
| 37 | *Panorama para mordisquear* (Ramiro 20, Tequila y su bar) | Un personaje nuevo hecho a partir de una foto (un conejo cabeza de león, `tequilaMQ`, con su voz y su retrato); una planta que pierde hojas sola, con los instantes de la música (`macetaMQ`); un local que cambia de estado a lo largo del día, de «se traspasa» al neón que se enciende letra a letra (`localMQ`, `barNeonMQ`); un bar de cine negro con lamas en dos pasadas, lámpara de interrogatorio y color solo en lo que se repinta (`barMQ`); una pared de recortes con los casos de la serie (`recortesPantMQ`) (`panorama-para-mordisquear/`) |

Además, la campaña del final de temporada (cuatro shorts verticales con escenas de *Agua pasada*, `campana-final/`). El juego *Archivos de A.G.U.A.* y el arcade viven en su propio repositorio (`PRODUCCION.md`).

- **Una zona compartida crece por opciones, no por copias:** si una película necesita algo nuevo en la plaza (nieve, marea, crecida), se añade una opción que no cambia nada cuando no se usa.
- **Árboles, follaje, cielo y montañas** de Almagre (la calle, el parque, la plaza, la Ribera, el estanque, el Pico Nevado) se pintan con la acuarela de `escenarios/src/00_wc.js` (`wcWash`, `wcInk`). Antes de tocarlos, lee `FONDOS.md` §3 y `LEGADO.md` §3: reservar el papel, dos veladuras, borde húmedo, plumilla con bordes perdidos, variedad de especies.
- **Lo bueno de una película pasa al motor** (`escenarios/src/24_vida.js`: paredes sin dientes, espejos de suelo, charcos, viento, luz de ventana). Al subirlo, quítalo del archivo de origen y reconstruye todas las películas que lo usan (`GUIA-ESCENARIOS.md`, Verificación).

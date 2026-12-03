# Las desventuras de SKI · Capítulo 2 «Primer contrato» · contrato de producción

Las mismas reglas y la misma forma de trabajar que en el capítulo 1 (`../cap1/PRODUCCION.md`: léelo otra vez si hace falta). Antes de escribir una línea, léete:
- `GUION.md`, el guion;
- `dialogos.py` → `src/07_dialogos.js`, los tiempos y las marcas. Dura **9:01**.

El director vio el capítulo 1 y dijo «es cine». Este tiene que estar a la misma altura y tiene que ser **más largo y más rico**.
- **Un mundo nuevo y luminoso:** el bosque de setas gigantes de día, con esporas doradas y luz cálida de pan recién hecho, y de noche, con las setas que brillan en azul. Es el contraste con Hvítmark.
- **Comedia de pueblo** que se va volviendo siniestra.
- **El combate con los movimientos nuevos de SKI:** `tajoH`, `estocada`, `tajoArriba`, `parada`, `contra`, `esquiva`, `rodar`, `tropiezo`, `recibe` y `espadaAtascada` (ver `../diseno/hoja-ski-combate.png`), con pausas de impacto, onomatopeyas y una coreografía que nunca repite golpe.
- **SKI ya lleva la máscara** desde el principio (nada de casco), con el parche de éter en el pecho y en el antebrazo. En la huida se le añade el del hombro.

## Las reglas de la casa (no cambian)
- **Sufijo `SK`** y prefijo de tu módulo. Busca con grep antes de declarar un nombre.
- **Sin `ctx.filter` en cada cuadro.** Todo es función de `t`.
- `dialogos.py` es mío: pide en tu informe las marcas o el tiempo que necesites.
- Solo tocas tus archivos.
- Un navegador a la vez.
- Nada de commits.
- Sin gore.

## Cómo está montado
- `build.py`: el motor, lo común de la serie (`../src/`: SKI, voces, utilidades, el reparto y los decorados del capítulo 1) y `src/`. Los módulos propios del capítulo 1 (`../cap1/src/50_guerra.js`, `60_ruinas.js`, `65_musica.js`) **no** se cargan aquí.
  - Si te hace falta algo de ellos (la tarjeta final de piedra, el almacén, el túnel, el tema de SKI…), está en la serie o hay que llevarlo a la serie. Ver «Lo común» más abajo.
- `src/99_pelicula.js` (`ESCENAS_SK`): las funciones de cada escena. Pruebas en `pruebas/` (`fotos.js` y `hojas.js`), con `SK_TAG`.

## Reparto
| Agente | Archivo | Qué |
|---|---|---|
| **K** | `../src/11_reparto2.js` | Los monstruos nuevos (en `monstruoSK` o con su propia función) y sus bocadillos |
| **E** | `../src/21_setas.js` | El mundo de las setas y sus decorados |
| **C** | `src/65_musica.js` y `../src/30_musica.js` | La música y el sonido del capítulo, y lo común de la serie |
| **D1** | `src/50_aldea.js` | Escenas 1–6: `sceneAterrizajeSK`, `sceneAldeaSK`, `sceneMayorSK`, `sceneTroncoSK`, `sceneAnochecerSK`, `sceneSotanoSK` |
| **D2** | `src/60_huida.js` | Escenas 7–12: `sceneCenaSK`, `sceneHuidaSK`, `scenePuenteSK`, `sceneQuedaSK`, `sceneSaltoSK`, `sceneFinSK` |

## Qué hace falta

### K · `../src/11_reparto2.js`
Al nivel del reparto del capítulo 1, en 3/4.
- **Pliego, el cofre mímico escribano.** Es personaje FIJO de la serie: cuídalo como a SKI.
  - **Aspecto:** madera oscura con herrajes de latón, dientes de cofre y una lengua larga de pergamino sobre la que escribe (la letra aparece mientras habla). Unas patitas cortas cuando anda, si le van bien.
  - **Animaciones:**
    - abrir y cerrar la tapa;
    - hablar (la tapa sube y baja);
    - sacar la lengua y escribir en ella;
    - cerrarse de golpe (asustado);
    - ir encadenado al escritorio;
    - ir en brazos de SKI, quejándose de los baches;
    - firmar, sellar y ofrecer el contrato.
  - Bocadillo de pergamino con lacre, voz `pedante`.
- **La Seta Mayor:** una colmenilla anciana, arrugada y dulce, con chal y bastón, que sirve el té. Voz `abuela`.
- **Los aldeanos:**
  - níscalos y champiñones bajitos, con varias variantes, que saludan con el sombrero, miden con cinta y llevan antorchas de luciérnaga;
  - el **niscalo** guía;
  - un coro **aldea**.
- **Las amanitas de la guardia:** rojas con lunares blancos y lanza. Atacan, cortan el paso y caen rebotando en el barranco de esporas.
- **El rebozuelo cocinero:** delantal y cucharón. Lanza el cucharón, que vuelve como un bumerán.
- **El Hongo:** un yesquero enorme y viejo, con gafas, que teje y aparta golpes con el bastón sin levantarse. Voz `viejo`. Al final le da la bufanda a SKI.
- **Bocadillos:** pliego, mayor, hongo, niscalo, aldea, amanita y cocinero.
- **Brusca:** ya existe. Si hace falta, añádele `come` (comerse un contrato entero, con el papel arrugándose y desapareciendo).
- **Utilería:**
  - contratos (pila, rollo, firmados);
  - la bufanda tejida;
  - la guirnalda de hongos;
  - la cinta de medir;
  - las tazas de té y las galletas;
  - las redes de micelio.
- **Pedidos que quedaron del capítulo 1** (si te da tiempo):
  - `correr` para trasgos, ogro y Brann;
  - movimientos reales del Escarchero: `embestida`, `retrocede`, `derrapa`, `puñetazo`;
  - `espadaSK` volando con el eje en el centro.

### E · `../src/21_setas.js`
Mundos 2.5D del motor, al nivel del capítulo 1, con las coordenadas, los encuadres y el rendimiento documentados.
- **`bosqueSetasSK`:** setas gigantes como torres, esporas doradas que flotan, musgo, luz de día cálida. `o.noche`: las setas brillan en azul.
  - Sombreros sobre los que se puede botar, con las coordenadas de un sombrero para el aterrizaje.
- **`aldeaSetasSK`:**
  - casitas en los pies de las setas, faroles de luciérnaga, banderines de hojas y la cocina comunal con una olla enorme;
  - el cartel «BIENBENIDOS, FORASTEROS» con la B tachada y corregida a V con letra fina;
  - el libro de visitas con nombres tachados;
  - de día y de noche.
- **`casaMayorSK`:** interior acogedor, con mesa de té y una trampilla en el suelo que se abre con `o.trampilla` (t0).
- **`troncoHuecoSK`:** interior de tronco con ovillos, bufandas colgadas y una mecedora.
- **`sotanoContratosSK`:** estanterías hasta el techo con cientos de contratos, el escritorio de Pliego y su cadena.
- **`puenteRaicesSK`:** un puente de raíces sobre un barranco lleno de esporas mullidas. `o.corte` (t0): las raíces se cortan y el puente se descuelga.
- **Del capítulo 1, si hace falta:**
  - `almacenSK`, ahora con un frasco nuevo brillante, «Hombro izq.»: añade `o.frascos` = lista de etiquetas visibles;
  - `tunelMundosSK`;
  - y una vista corta del desierto con algo enorme nadando bajo la arena: `desiertoAsomaSK`, para el capítulo 3.

### C · `src/65_musica.js` + `../src/30_musica.js`
- **Primero, lo común de la serie:** saca de `../cap1/src/65_musica.js` a `../src/30_musica.js` lo que van a usar todos los capítulos:
  - el tema de SKI, con sus versiones;
  - el acorde de Grímr;
  - el sonido del éter;
  - el túnel;
  - el almacén, con el reloj y la caja de música;
  - la tarjeta final;
  - la infraestructura de mezcla (trim, compresor y techo).
  El capítulo 1 tiene que seguir sonando igual: haz que su `65_musica.js` use lo común, y compruébalo midiendo el capítulo 1 antes y después.
- **Este capítulo:**
  - el bosque de setas: maderas (flauta y fagot), arpa y una marimba de setas, que se va torciendo hacia lo siniestro;
  - el tema de Pliego: un clavecín pedante;
  - el Hongo: un contrabajo cansado;
  - la persecución, con el tema de SKI en versión huida, larga;
  - el primer golpe bueno de SKI, con la versión épica corta;
  - el anochecer, íntimo;
  - todos los sonidos: botes, esporas, té, firmas, la cadena, las redes, el cucharón bumerán, las raíces que se cortan y las amanitas que rebotan en las esporas.
- **−14 LUFS ±1** por escena, pico por debajo de 0,85, y que los bleeps se lean.
- **`SON_SK`** con los tiempos que sigan las escenas, sincronizado con lo que publiquen D1 y D2.

### D1 y D2
Ruedan como en el capítulo 1:
- planos con intención;
- comedia en los tiempos;
- `POS[who]` para los bocadillos;
- guardas y un respaldo sencillo para lo de K y E, hasta que llegue;
- sus tiempos publicados para C (como `gueTiemposSK`): `aldTiemposSK` (D1) y `huiTiemposSK` (D2);
- la tarjeta final de piedra y los créditos («2 · Primer contrato»), que hace D2 portando la del capítulo 1 o llevándola a la serie, de acuerdo con C.

# API del motor Almagre 2D

La genera `sync.py` a partir de los comentarios del código: no se edita. Para ver el código de una función: `python scripts/api.py NOMBRE`.

## mundo/10_sprites.js
```
MUNDO · SPRITES. Un solo trato para los dos elencos: el de Almagre (Ramiro, Teo…, 18×13 píxeles, posturas sueltas) y el de SKI
(32×48 y más, animaciones por cuadros). Lo usan igual Almagre 2D (planos) y Almagre 2.5D (recortes de papel en un mundo 3D).
Medidas en cm, y hacia ARRIBA, suelo 0. giro: 0 de frente · 90 hacia la izquierda · −90 hacia la derecha · 180 de espaldas.
```
- `animDe(id)` animaciones de un personaje de SKI: {L cuadros, T segundos por cuadro, A píxeles que avanza cada cuadro, una} o null si es del elenco de Almagre
- `postura(id, o, t)` la postura de un instante. Los pies van con la distancia recorrida (o.rec), así que no patinan. o.f manda: {anim: 'tajo'} (SKI), {happy: true} (Almagre) · o.desde: cuándo empieza una animación de una vez
- `boca(id, nom, t, f)` quien habla mueve la boca mientras salen las letras (f: {mouthO: false} para impedirlo)
- `ruta(t, P, o = {})` recorrido por puntos [[t, x, z, y?]…]. Mira hacia donde va; parado, mira a o.mira [x, z] o a o.giro (0 = de frente). o.corre · o.gira: segundos que tarda en darse la vuelta (.3). Se reparte en D.actor: D.actor('ski', { ...ruta(t, [[1, -300, 400], [4, 0, 400]]), f: … })
- `ladoDe(g, cam = 0)` hacia qué lado enseña el dibujo: 1 como está pintado (derecha), −1 espejado; entre medias, el recorte dándose la vuelta de canto
- `revisaDialogos(D)` comprueba los diálogos antes de repartir los tiempos: quién habla y con qué ánimo

## mundo/20_pixel.js
```
MUNDO · PÍXEL. Las texturas de la casa pasadas a pixel art (paleta corta y tramado de Bayer, como los mundos de SKI) y el pincel de píxeles
para dibujar piezas nuevas. FILM.pixel = cm por píxel (2.6, el de los sprites de SKI); 0 deja los materiales pintados, como en Ramiro Lagos.
PINCEL DE PÍXELES: new Px(ancho, alto) en píxeles, y hacia abajo. Sombrea con una rampa y luz de arriba a la izquierda.
  bola(cx, cy, rx, ry, rampa) · rect(x, y, w, h, rampa, v) · linea(x0, y0, x1, y1, color, grosor) · pon(x, y, color) · contorno() · acaba(cell, pie) → pieza
MATERIALES: M.ladrillo({c, w, h…}) → lo que entiende el motor (textura en 2D, material con relieve en 2.5D). w, h en cm: el trozo que se repite
```
- `rampa(c, n = 5, k = 1)` rampa de n colores alrededor de un color: sombras hacia el azul, luces hacia el ámbar
- `pixela(T, cm = cmPixel(), o = {})` textura pintada {c, w, h} → la misma en pixel art. o.n colores (12) · o.fuerza del tramado (18) · o.contraste (1.35)
- `px.bola(cx, cy, rx, ry, R_, o = {})` volumen elíptico. o.y1: corta por abajo · o.mota(x, y): suma al valor de luz (hojas, vetas)
- `px.rect(x0, y0, w, h, R_, v = .5)` v: luz 0…1, número o función (x, y)
- `px.luce(x, y, w, h, c)` lo que da luz propia (cristal, bombilla, ventana): se ve encendido de noche. luce(x, y, color) o luce(x, y, w, h, color)
- `px.acaba(cell = 2.6, pie)` → pieza medida como un sprite. pie: [columna, fila] del apoyo (por defecto, centro abajo)

## mundo/30_cosas.js
```
MUNDO · COSAS. Piezas de decorado en pixel art, a la escala de los sprites: p.cosa('arbol', { en: [x, z], alto, color, sem… }).
En 2D son planos; en 2.5D, recortes de cartón que dan sombra. Se pintan una vez. Para una nueva: COSAS.boya = o => { const g = new Px(20, 30); …; return g.contorno().acaba(); }
```
- `granoPx(x, y)` ancho en píxeles de un texto con la letra de la casa
- `cosa.arbol(o)` copa redonda: {alto 300, color [r,g,b], tronco, sem, flor: [r,g,b]}
- `cosa.seta(o)` {alto 220, color del sombrero, luz: true (brilla de noche)}
- `cosa.farol(o)` {alto 260, apagado: true} · la luz va aparte: luz() → focos: [{ en: [x, 236, z − 6], k: 1.6 }]
- `cosa.cartel(o)` {txt: 'PLAZA', ancho}
- `cosaDe(nm, o = {})` la pieza pintada, en caché
- `pintaFachada(o)` fachada en pixel art para la cara de una caja: M.fachada({w, h, pared: [r,g,b], filas, cols, puerta: columna o false, luz: true, zocalo})

## 2d/00_puente.js
```
2D · puente: lo poco que los módulos heredados esperan y no trae la copia de motor/base
```

## 2d/10_plano.js
```
2D · EL PLANO. Una escena 2D con profundidad de verdad: cada superficie es un plano colocado en un mundo en cm y se proyecta en perspectiva;
los personajes y las cosas son sprites. Mismas medidas y mismos nombres que Almagre 2.5D y 3D: x derecha · y ARRIBA (suelo 0) · z hacia el fondo.
  escena('plaza', { monta(p) {lo quieto}, luz: t => horaLuz(19, {focos}), vivo(t, D) {lo que se mueve} })
En monta(p): p.cielo · p.fondo · p.suelo · p.muro · p.caja · p.casa · p.cosa · p.panel · p.en
La cámara mira siempre de frente ({ojo, mira, fov}): si «mira» no está delante del ojo, el cuadro se desplaza (como una cámara de fuelle), nunca gira.
```
- `creaMat(T, o = {})` textura de M.* : {c lienzo, w, h cm, …opciones}. En píxel se guarda a un punto por píxel y se amplía sin suavizar
- `cubre(m, w, h, huecos)` repite un material hasta cubrir w × h cm (huecos: [{u, y}] recortados). En caché dentro de la escena
- `plano.mete(q)` capa: 0 fondo · 1 suelos · 2 por profundidad
- `plano.en(o, f)` grupo desplazado: p.en({en:[x, y, z], id}, p => {…})
- `plano.cielo(o = {})` el cielo sale solo de la hora de luz(t). Aquí se afina: {nubes: 5, estrellas, astro: false, cm: tamaño del píxel, arriba, abajo (colores fijos)}
- `plano.fondo(nm, o = {})` silueta de lejos: 'montes' | 'bosque' | 'ciudad'. {x: 0, z: 4000, y: 0, ancho, alto, color, cell, nieve, luces}. Se repite en espejo a los lados para que nunca se acabe (solo: true lo evita)
- `plano.suelo(o)` suelo, techo (abajo: true) o plataforma: {x:[a, b], z:[a, b], y: 0, mat}. mat: M.agua() refleja lo que tiene detrás
- `plano.muro(o)` pared vertical de (x, z) a (x, z): {de, a, alto, y: 0, mat, huecos: [{u:[desde, hasta], y:[abajo, arriba]}], tono: −1…1, id}. Se dibuja lo que haya detrás del hueco
- `plano.caja(o)` caja: {x, y, z: [a, b]} o {en:[x, yBase, z] centro, tam:[ancho, alto, fondo]}, mat, caras: {arriba, frente}: otro material para esas caras, id. Se puede pisar
- `plano.cosa(nm, o = {})` pieza dibujada, quieta: nombre de COSAS o new Px(…)…acaba(). {en:[x, z] o [x, y, z], esc, espejo, mece: 0…1 (se mueve con el viento), id + opciones de la cosa}
- `plano.panel(o)` cuadro, cartel o ventana pegados a un plano que mira a la cámara: p.panel({en:[x, yBase, z], tam:[w, h], mat})
- `plano.casa(o)` casa: {en:[x, z] (centro de la fachada, al pie), ancho, alto, fondo, pared, tejado:[r, g, b] o false, filas, cols, puerta, luz, toldo, ladrillo, id}
- `plano.altura(x, z, yMax = 1e9)` altura del suelo o del mueble más alto bajo (x, z) sin pasar de yMax; −1e9 si no hay
- `plano.encima_(c, z)` orden de lo que está encima de una caja: después de ella y, entre lo que comparte caja, de lejos a cerca
- `cara(q, k, m, w, h, H_, tono = 0, lado = false)` textura repetida de una cara, una vez

## 2d/20_camara.js
```
2D · CÁMARA. {ojo:[x, y, z], mira:[x, y, z], fov} como en 3D, pero mira siempre al frente: mira desplaza el cuadro. Todo es función de t.
```
- `aPantalla(p)` punto del mundo → [x, y] en px del lienzo y distancia en cm
- `travel(t, K)` recorrido por claves [[t, {ojo, mira, fov}]…]: arranca y frena suave y pasa sin parar por las intermedias
- `temblor(c, t, k = 1)` pulso de cámara en mano
- `encuadra(esc, t, S, o = {})` encuadre automático: encuadra('plaza', t, ['ski', 'brusca'], {plano: 'general'|'entero'|'medio'|'primero', angulo: 0…30 (la cámara se aparta a un lado y se ven los costados), picado: 6, fov: 30, aire: 1, lado: −1…1 (sitio a un lado), techo: 0…0,4 (sitio arriba para el bocadillo; se pone solo si alguien habla)}). Sirve en horizontal y vertical. Los sujetos son ids de vivo(), ids de monta() o puntos [x, y, z]

## 2d/30_render.js
```
2D · DIBUJO DE UN CUADRO. Orden: fondos → suelos → sombras → lo demás, de lejos a cerca → luz (mapa que multiplica) → cielo por detrás → lo que brilla.
D en vivo: D.actor · D.cosa · D.luz · D.particulas · D.en (contexto crudo a una profundidad)
recoge lo vivo de un instante (también lo usan encuadra y el inspector)
```
- `horaLuz(h, o = {})` la luz a una hora (0…24): cielo, sol, noche. o: {focos:[{en, col, k, radio}], ambiente: 1 (brillo general), tinte:[r, g, b], az, el (sol: 0 = al fondo, 90 = derecha), k, niebla:{k, col}}
- `mips(T)` ---------- una superficie que baja de A:[y, z] a B:[y, z] a todo lo ancho x0…x1 (suelo, tejado): fila a fila, exacta ----------
- `frontal(g, T, x0, x1, y0, y1, z)` rectángulo que mira a la cámara
- `estampa(g, c, q, en, o = {})` sprite medido {c, cell, pie}: sx = −1…1 (espejo o a medio girar)
- `baseDe(q)` ---------- lo hundido no tapa la orilla: los suelos se dibujan antes que lo demás, así que el agua, un muro o una pieza por debajo de un suelo MÁS CERCANO se recortan con su silueta ----------
- `pintaAgua(q, t, V)` ---------- agua: refleja lo ya dibujado detrás ----------
- `D.actor(id, o = {})` personaje: {en:[x, z] (se apoya en lo que haya debajo hasta yMax: 200 cm) o [x, y, z], giro (90 izquierda, −90 derecha), anda, rec, corre (los da ruta), f: postura, desde, esc, id, oculto, vuela, alabeo, a: opacidad, sombra: false}
- `D.cosa(nm, o = {})` cosa que se mueve: nombre de COSAS o pieza de Px. {en, esc, alabeo (grados), espejo, a, id (la nombra para encuadra y el inspector), …opciones de la cosa}
- `D.luz(f)` foco que se mueve: {en:[x, y, z], col, k, radio}
- `D.particulas(o)` {tipo: polvo, nieve, lluvia, hojas, petalos, chispas, humo, luciernagas, burbujas; x:[a, b], y, z, n, tam, col, cae, viento}
- `D.en(z, f)` dibujo libre a una profundidad: D.en(z, (g, aPantalla) => …) en píxeles del lienzo
- `pintaItem(q, t, V, g, em)` una pieza de la lista. g: el lienzo; em: true → solo recorta lo que tapa en la capa que brilla
- `pintaEscena(E, t, cam, o = {})` el cuadro entero. o: {post, sinCielo}

## 2d/50_reproductor.js
```
2D · REPRODUCTOR. La película es un objeto FILM (el mismo contrato que Almagre 3D y 2.5D):
  { titulo, DUR, pixel: 2.6 (cm por píxel del decorado; 0 = materiales pintados), vertical: true (si nace en 9:16), cajas: true (diálogos en la caja clásica de Almagre en vez de bocadillos),
    tomas: [{t0, escena, nombre, camara: (t, u, s) => cámara, entra: 'corte'|'disolver'|'negro'|'mosaico', dur, post}],
    dialogos: [{t, who, txt, mood, face, hold}], rotulos: [{t0, t1, big, small}], encima(t): dibujo final, events(): [[t, at => sonido]…], beds(t, now), audioInit(ac), fade(t), post: {vineta: .35, tono} }
Modo prueba: ?t=SEG. window.__seek, __perf, __audioTest, __renderSong, __inspecciona, __planta, __hoja, __huella.
```
- `usaBoc()` quién dibuja los diálogos
- `bootFilm()` la película llama a bootFilm() al final de su último módulo

## 2d/60_inspector.js
```
2D · INSPECTOR. Lo que un agente necesita saber de un cuadro sin mirar la imagen: quién sale, dónde, si se distingue del fondo, si algo lo tapa,
si flota, si la letra le cae encima y cuánto cuesta.
```
- `__planta(id, t = 0)` una escena en texto: qué hay, dónde, de lejos a cerca, y dónde pisa cada quien

## De la casa 2D (motor/base): se usan igual

- **02_acuarela.js**: `wcWash(g, pts, col, a, o = {})` · `wcTex(g, w, h, a = .5, gr = .3)` · `wcInk(g, pts, w, a, s, lost = .15, col = INKC)`
- **21_audio.js**: `NT(n)` · `auBed(name, buf, type, f, q, dest)` · `bedSet(name, v, n, tc = .4)` · `env(g, at, v, atk, dur, rel = .08)` · `tone(f, at, dur, vol, type = 'sine', f2, dest = AU.bS, atk = .005)` · `noiseHit(at, dur, o)` · `bleep(at, b)` · `yawn(at, base = 300)` · `stepTap(at, v = 1, f = 1800)` · `clogClack(at, v = 1)` · `thump(at, v = 1, f = 90)` · `whoosh(at, dur = .6, v = 1, f0 = 400, f1 = 2400)` · `creak(at, v = 1)` · `doorSlam(at, v = 1)` · `doorStop(at, v = 1)` · `frameRattle(at, v = 1, n = 9)` · `alarmBeep(at, n = 4)` · `chirp(at, v = 1)` · `cloth(at, dur = .5, v = 1)` · `paperFlip(at, v = 1)`

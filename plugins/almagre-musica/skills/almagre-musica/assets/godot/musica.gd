extends Node
## La música del juego (Godot 4.3 o posterior). Lo genera scripts/exporta.py --godot.
## 1. Copia esta carpeta a res://musica/   2. Proyecto > Ajustes > Globales > Autoload: añade musica.gd con el nombre «Musica»
##   Musica.pon("valle")                      cambia al compás siguiente, con fundido
##   Musica.pon("jefe", 0.0, false)           entra ya, sin fundido
##   Musica.capas({"combate": 1.0})           enciende o apaga capas de la canción que suena (0 a 1)
##   Musica.remate("victoria")                suena encima y agacha la canción
##   Musica.para()

const CANCIONES := {}
const BUS := "Musica"

var actual := ""
var _p: AudioStreamPlayer
var _turno := 0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	if AudioServer.get_bus_index(BUS) < 0:
		AudioServer.add_bus()
		var n := AudioServer.bus_count - 1
		AudioServer.set_bus_name(n, BUS)
		var tope := AudioEffectHardLimiter.new()
		tope.ceiling_db = -1.0
		AudioServer.add_bus_effect(n, tope)

func pon(id: String, fundido := 1.6, al_compas := true) -> void:
	if id == actual:
		return
	var espera := _hasta_compas() if al_compas else 0.0
	actual = id
	_turno += 1
	var mio := _turno
	if espera > 0.0:
		await get_tree().create_timer(espera).timeout
		if mio != _turno:
			return
	_apaga(fundido)
	_p = _toca(id)
	if fundido > 0.0:
		var hasta := _p.volume_db
		_p.volume_db = -40.0
		_p.create_tween().tween_property(_p, "volume_db", hasta, fundido * 0.5)

func capas(q: Dictionary, segundos := 0.6) -> void:
	if _p == null or not _p.stream is AudioStreamSynchronized:
		return
	var s: AudioStreamSynchronized = _p.stream
	var nombres: Array = CANCIONES[_p.get_meta("id")].capas.keys()
	for c in q:
		var k := nombres.find(c)
		if k >= 0:
			var de := db_to_linear(s.get_sync_stream_volume(k))
			_p.create_tween().tween_method(func(v: float): s.set_sync_stream_volume(k, linear_to_db(maxf(v, 0.001))), de, float(q[c]), segundos)

func remate(id: String) -> void:
	var r := _toca(id)
	r.finished.connect(r.queue_free)
	if _p != null:
		var p := _p
		var antes: float = CANCIONES[p.get_meta("id")].db
		var t := p.create_tween()
		t.tween_property(p, "volume_db", antes - 18.0, 0.05)
		t.tween_interval(CANCIONES[id].seg)
		t.tween_property(p, "volume_db", antes, 0.6)

func para(fundido := 1.6) -> void:
	_turno += 1
	actual = ""
	_apaga(fundido)

func _toca(id: String) -> AudioStreamPlayer:
	var d: Dictionary = CANCIONES[id]
	var carpeta: String = get_script().resource_path.get_base_dir()
	var s := AudioStreamSynchronized.new()
	s.stream_count = d.capas.size()
	var k := 0
	for c in d.capas:
		var o: AudioStreamOggVorbis = load(carpeta + "/" + d.capas[c].archivo)
		o.loop = d.bucle
		o.loop_offset = d.vuelve
		s.set_sync_stream(k, o)
		s.set_sync_stream_volume(k, 0.0 if d.capas[c].suena else -60.0)
		k += 1
	var p := AudioStreamPlayer.new()
	p.stream = s
	p.bus = BUS
	p.volume_db = d.db
	p.set_meta("id", id)
	add_child(p)
	p.play()
	return p

func _hasta_compas() -> float:
	if _p == null or not _p.playing:
		return 0.0
	var c: float = CANCIONES[_p.get_meta("id")].seg_compas
	return c - fmod(_p.get_playback_position() + AudioServer.get_time_since_last_mix(), c)

func _apaga(fundido: float) -> void:
	if _p == null:
		return
	var viejo := _p
	_p = null
	if fundido <= 0.0:
		viejo.queue_free()
		return
	var t := viejo.create_tween()
	t.tween_property(viejo, "volume_db", -40.0, fundido)
	t.tween_callback(viejo.queue_free)

"""Tinta 3D · pruebas · OpenGL 3.3 por ctypes, sin instalar nada.

Lo justo de PyOpenGL que usa fotogramas.py (mismos nombres: glXxx y GL_XXX), hablando directo con libGL de Mesa
a través de GLX sobre un X virtual (Xvfb). Sirve donde no hay PyOpenGL ni libEGL: basta con libGL, libX11 y Xvfb,
que suelen venir con Mesa. fotogramas.py lo usa solo si no encuentra PyOpenGL.

  import gl_ctypes as G
  G.contexto()            # arranca Xvfb si no hay DISPLAY y crea un contexto 3.3 core (llvmpipe en la CPU)
"""
import os, ctypes, subprocess, time, atexit
import numpy as np

c_int, c_uint, c_float, c_void_p, c_char_p = ctypes.c_int, ctypes.c_uint, ctypes.c_float, ctypes.c_void_p, ctypes.c_char_p

# --- constantes (las mismas cifras que WebGL2) ---
K = dict(
    ARRAY_BUFFER=0x8892, ELEMENT_ARRAY_BUFFER=0x8893, STATIC_DRAW=0x88E4, DYNAMIC_DRAW=0x88E8,
    FLOAT=0x1406, UNSIGNED_BYTE=0x1401, UNSIGNED_SHORT=0x1403, UNSIGNED_INT=0x1405, INT=0x1404,
    TRIANGLES=0x0004, TEXTURE_2D=0x0DE1, TEXTURE0=0x84C0, RGBA=0x1908, RGBA8=0x8058, RGB=0x1907,
    DEPTH_COMPONENT=0x1902, DEPTH_COMPONENT24=0x81A6, NEAREST=0x2600, LINEAR=0x2601, CLAMP_TO_EDGE=0x812F,
    TEXTURE_MAG_FILTER=0x2800, TEXTURE_MIN_FILTER=0x2801, TEXTURE_WRAP_S=0x2802, TEXTURE_WRAP_T=0x2803,
    FRAMEBUFFER=0x8D40, RENDERBUFFER=0x8D41, COLOR_ATTACHMENT0=0x8CE0, DEPTH_ATTACHMENT=0x8D00, FRAMEBUFFER_COMPLETE=0x8CD5,
    COLOR_BUFFER_BIT=0x4000, DEPTH_BUFFER_BIT=0x0100, DEPTH_TEST=0x0B71, CULL_FACE=0x0B44, POLYGON_OFFSET_FILL=0x8037, BLEND=0x0BE2,
    VERTEX_SHADER=0x8B31, FRAGMENT_SHADER=0x8B30, COMPILE_STATUS=0x8B81, LINK_STATUS=0x8B82, INFO_LOG_LENGTH=0x8B84,
    NONE=0, FALSE=0, TRUE=1, RENDERER=0x1F01, VERSION=0x1F02, NO_ERROR=0,
)
for k, v in K.items(): globals()['GL_' + k] = v

_GL = None
_fn = {}

def _proc(name, res, args):
    if name in _fn: return _fn[name]
    p = _GL.glXGetProcAddressARB(name.encode())
    if not p: raise RuntimeError('libGL no tiene ' + name)
    f = ctypes.CFUNCTYPE(res, *args)(p); _fn[name] = f; return f

def _xvfb():
    if os.environ.get('DISPLAY'): return
    for n in range(91, 120):
        if not os.path.exists(f'/tmp/.X11-unix/X{n}') and not os.path.exists(f'/tmp/.X{n}-lock'): break
    pr = subprocess.Popen(['Xvfb', f':{n}', '-screen', '0', '64x64x24', '-nolisten', 'tcp'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    atexit.register(pr.terminate)
    os.environ['DISPLAY'] = f':{n}'
    for _ in range(50):
        if os.path.exists(f'/tmp/.X11-unix/X{n}'): break
        time.sleep(.1)

def contexto():
    global _GL
    _xvfb()
    X = ctypes.CDLL('libX11.so.6'); _GL = ctypes.CDLL('libGL.so.1')
    X.XOpenDisplay.restype = c_void_p; X.XOpenDisplay.argtypes = [c_char_p]
    d = X.XOpenDisplay(None)
    if not d: raise SystemExit('no se abre el X virtual (¿falta Xvfb?)')
    _GL.glXGetProcAddressARB.restype = c_void_p; _GL.glXGetProcAddressARB.argtypes = [c_char_p]
    _GL.glXChooseFBConfig.restype = ctypes.POINTER(c_void_p); _GL.glXChooseFBConfig.argtypes = [c_void_p, c_int, ctypes.POINTER(c_int), ctypes.POINTER(c_int)]
    n = c_int(); cfg = _GL.glXChooseFBConfig(d, 0, (c_int * 13)(0x8011, 1, 0x8010, 4, 8, 8, 9, 8, 10, 8, 12, 24, 0), ctypes.byref(n))
    if not n.value: raise SystemExit('GLX sin configuraciones')
    cca = ctypes.CFUNCTYPE(c_void_p, c_void_p, c_void_p, c_void_p, c_int, ctypes.POINTER(c_int))(_GL.glXGetProcAddressARB(b'glXCreateContextAttribsARB'))
    ctx = cca(d, cfg[0], None, 1, (c_int * 7)(0x2091, 3, 0x2092, 3, 0x9126, 1, 0))
    if not ctx: raise SystemExit('GLX no crea el contexto 3.3 core')
    _GL.glXCreatePbuffer.restype = c_void_p; _GL.glXCreatePbuffer.argtypes = [c_void_p, c_void_p, ctypes.POINTER(c_int)]
    pb = _GL.glXCreatePbuffer(d, cfg[0], (c_int * 5)(0x8041, 16, 0x8040, 16, 0))
    _GL.glXMakeContextCurrent.argtypes = [c_void_p] * 4
    if not _GL.glXMakeContextCurrent(d, pb, pb, ctx): raise SystemExit('GLX no activa el contexto')
    print('GL:', glGetString(GL_RENDERER).decode(), '·', glGetString(GL_VERSION).decode())

# --- funciones (firma de PyOpenGL donde fotogramas.py la usa) ---
def _f(name, res, *args):
    def call(*a): return _proc(name, res, args)(*a)
    return call

glGetString = lambda e: _proc('glGetString', c_char_p, (c_uint,))(e)
glGetError = _f('glGetError', c_uint)
glFinish = _f('glFinish', None)
glEnable = _f('glEnable', None, c_uint); glDisable = _f('glDisable', None, c_uint)
glClear = _f('glClear', None, c_uint); glClearColor = _f('glClearColor', None, c_float, c_float, c_float, c_float)
glDepthMask = _f('glDepthMask', None, ctypes.c_ubyte); glPolygonOffset = _f('glPolygonOffset', None, c_float, c_float)
glViewport = _f('glViewport', None, c_int, c_int, c_int, c_int)
glActiveTexture = _f('glActiveTexture', None, c_uint); glBindTexture = _f('glBindTexture', None, c_uint, c_uint)
glTexParameteri = _f('glTexParameteri', None, c_uint, c_uint, c_int)
glBindBuffer = _f('glBindBuffer', None, c_uint, c_uint)
glEnableVertexAttribArray = _f('glEnableVertexAttribArray', None, c_uint)
glVertexAttribDivisor = _f('glVertexAttribDivisor', None, c_uint, c_uint)
glAttachShader = _f('glAttachShader', None, c_uint, c_uint); glUseProgram = _f('glUseProgram', None, c_uint)
glCreateShader = _f('glCreateShader', c_uint, c_uint); glCreateProgram = _f('glCreateProgram', c_uint)
glCompileShader = _f('glCompileShader', None, c_uint); glLinkProgram = _f('glLinkProgram', None, c_uint)
glFramebufferTexture2D = _f('glFramebufferTexture2D', None, c_uint, c_uint, c_uint, c_uint, c_int)
glFramebufferRenderbuffer = _f('glFramebufferRenderbuffer', None, c_uint, c_uint, c_uint, c_uint)
glBindFramebuffer = _f('glBindFramebuffer', None, c_uint, c_uint); glBindRenderbuffer = _f('glBindRenderbuffer', None, c_uint, c_uint)
glRenderbufferStorage = _f('glRenderbufferStorage', None, c_uint, c_uint, c_int, c_int)
glBindVertexArray = _f('glBindVertexArray', None, c_uint)
glDrawArrays = _f('glDrawArrays', None, c_uint, c_int, c_int)
glUniform1f = _f('glUniform1f', None, c_int, c_float); glUniform1i = _f('glUniform1i', None, c_int, c_int)
glCheckFramebufferStatus = _f('glCheckFramebufferStatus', c_uint, c_uint)

def _gen(name):
    def g(n=1):
        a = (c_uint * n)(); _proc(name, None, (c_int, ctypes.POINTER(c_uint)))(n, a); return a[0] if n == 1 else list(a)
    return g
glGenBuffers, glGenVertexArrays, glGenTextures, glGenFramebuffers, glGenRenderbuffers = map(_gen, ['glGenBuffers', 'glGenVertexArrays', 'glGenTextures', 'glGenFramebuffers', 'glGenRenderbuffers'])
def _del(name):
    def d(n, ids): a = (c_uint * n)(*ids); _proc(name, None, (c_int, ctypes.POINTER(c_uint)))(n, a)
    return d
glDeleteFramebuffers, glDeleteTextures = _del('glDeleteFramebuffers'), _del('glDeleteTextures')

def glShaderSource(s, src):
    b = src.encode(); arr = (c_char_p * 1)(b); ln = (c_int * 1)(len(b))
    _proc('glShaderSource', None, (c_uint, c_int, ctypes.POINTER(c_char_p), ctypes.POINTER(c_int)))(s, 1, arr, ln)
def _iv(name):
    def g(o, p): v = c_int(); _proc(name, None, (c_uint, c_uint, ctypes.POINTER(c_int)))(o, p, ctypes.byref(v)); return v.value
    return g
glGetShaderiv, glGetProgramiv = _iv('glGetShaderiv'), _iv('glGetProgramiv')
def _log(name, ivname):
    def g(o):
        n = max(1, globals()[ivname](o, GL_INFO_LOG_LENGTH)); b = ctypes.create_string_buffer(n)
        _proc(name, None, (c_uint, c_int, ctypes.POINTER(c_int), c_char_p))(o, n, None, b); return b.value
    return g
glGetShaderInfoLog, glGetProgramInfoLog = _log('glGetShaderInfoLog', 'glGetShaderiv'), _log('glGetProgramInfoLog', 'glGetProgramiv')
def glGetUniformLocation(p, name): return _proc('glGetUniformLocation', c_int, (c_uint, c_char_p))(p, name.encode() if isinstance(name, str) else name)

def _ptr(a): return None if a is None else np.ascontiguousarray(a).ctypes.data_as(c_void_p)
def glBufferData(target, nbytes, data, usage):
    a = np.ascontiguousarray(data); _proc('glBufferData', None, (c_uint, ctypes.c_ssize_t, c_void_p, c_uint))(target, nbytes, a.ctypes.data_as(c_void_p), usage)
def glVertexAttribPointer(i, size, ty, norm, stride, off):
    _proc('glVertexAttribPointer', None, (c_uint, c_int, c_uint, ctypes.c_ubyte, c_int, c_void_p))(i, size, ty, int(bool(norm)), stride, off)
def glDrawElements(mode, n, ty, off): _proc('glDrawElements', None, (c_uint, c_int, c_uint, c_void_p))(mode, n, ty, off)
def glDrawElementsInstanced(mode, n, ty, off, k): _proc('glDrawElementsInstanced', None, (c_uint, c_int, c_uint, c_void_p, c_int))(mode, n, ty, off, k)
def glTexImage2D(t, lvl, ifmt, w, h, b, fmt, ty, data):
    _proc('glTexImage2D', None, (c_uint, c_int, c_int, c_int, c_int, c_int, c_uint, c_uint, c_void_p))(t, lvl, ifmt, w, h, b, fmt, ty, _ptr(data))
def glDrawBuffers(n, bufs):
    a = (c_uint * n)(*[int(x) for x in bufs]); _proc('glDrawBuffers', None, (c_int, ctypes.POINTER(c_uint)))(n, a)
def _uv(name, extra=False):
    def u(loc, count, *rest):
        v = np.ascontiguousarray(rest[-1], np.float32)
        if extra: _proc(name, None, (c_int, c_int, ctypes.c_ubyte, c_void_p))(loc, count, int(bool(rest[0])), v.ctypes.data_as(c_void_p))
        else: _proc(name, None, (c_int, c_int, c_void_p))(loc, count, v.ctypes.data_as(c_void_p))
    return u
glUniform1fv, glUniform2fv, glUniform3fv, glUniform4fv = map(_uv, ['glUniform1fv', 'glUniform2fv', 'glUniform3fv', 'glUniform4fv'])
glUniformMatrix4fv = _uv('glUniformMatrix4fv', True)
def glReadPixels(x, y, w, h, fmt, ty):
    b = ctypes.create_string_buffer(w * h * 4)
    _proc('glReadPixels', None, (c_int, c_int, c_int, c_int, c_uint, c_uint, c_void_p))(x, y, w, h, fmt, ty, b); return b.raw

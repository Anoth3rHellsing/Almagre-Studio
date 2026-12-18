"""Tinta 3D · pruebas · fotogramas sin navegador.

Graba el motor con grabar.js (Node, WebGL2 de mentira) y reproduce cada llamada en un OpenGL real sin pantalla
(Mesa llvmpipe por EGL, en la CPU). Guarda un PNG por tiempo y una hoja de contactos. Sirve donde no hay navegador
(un servidor, la nube) y para revisar cambios del motor sin abrir la película. En casa basta con abrir el HTML.

uso:  python fotogramas.py [--t 0,4.5,8,12,17,22] [--w 960 --h 540] [--estilo tinta|acuarela|lowpoly|natural|cuadros] [--out capturas]
      [--peli demo|corto]                     qué película de tinta3d (carpeta con escena.js)
      [--video corto.mp4 --t 0:23:24]         todos los cuadros de un tramo (ini:fin:fps) a un MP4 (ffmpeg), sin sonido
Requiere: node, numpy, pillow y una de dos: PyOpenGL con libegl1 + libgl1-mesa-dri (EGL_PLATFORM=surfaceless),
o, sin instalar nada más, libGL + Xvfb de Mesa (lo hace gl_ctypes.py, que se usa solo si falta PyOpenGL).
Los sombreadores son GLSL ES 3.00 (WebGL2); aquí se cambian a #version 330 core solo para reproducirlos.
"""
import os, sys, json, base64, subprocess, tempfile, time
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('PYOPENGL_PLATFORM', 'egl')
import numpy as np
from PIL import Image
import ctypes
try:
    from OpenGL import EGL
    import OpenGL.GL as G
    CTYPES = False
except ImportError:                      # sin PyOpenGL: OpenGL de Mesa por ctypes sobre un X virtual
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import gl_ctypes as G
    CTYPES = True

HERE = os.path.dirname(os.path.abspath(__file__))

def args():
    a = {'t': '0,4.5,8,12,17,22', 'w': 960, 'h': 540, 'estilo': 'tinta', 'out': os.path.join(HERE, 'capturas'), 'peli': 'demo', 'video': '', 'cada': 12}
    v = sys.argv[1:]
    for i in range(0, len(v) - 1, 2):
        k = v[i].lstrip('-'); a[k] = type(a[k])(v[i + 1]) if k in a else v[i + 1]
    return a

def contexto():
    if CTYPES: return G.contexto()
    d = EGL.eglGetDisplay(EGL.EGL_DEFAULT_DISPLAY)
    if not EGL.eglInitialize(d, None, None): raise SystemExit('EGL no arranca (¿falta libegl1 / libgl1-mesa-dri?)')
    cfg = EGL.EGLConfig(); n = EGL.EGLint()
    EGL.eglChooseConfig(d, (EGL.EGLint * 3)(EGL.EGL_RENDERABLE_TYPE, EGL.EGL_OPENGL_BIT, EGL.EGL_NONE), ctypes.pointer(cfg), 1, ctypes.pointer(n))
    EGL.eglBindAPI(EGL.EGL_OPENGL_API)
    ctx = EGL.eglCreateContext(d, cfg, EGL.EGL_NO_CONTEXT, (EGL.EGLint * 7)(EGL.EGL_CONTEXT_MAJOR_VERSION, 3, EGL.EGL_CONTEXT_MINOR_VERSION, 3,
                               EGL.EGL_CONTEXT_OPENGL_PROFILE_MASK, EGL.EGL_CONTEXT_OPENGL_CORE_PROFILE_BIT, EGL.EGL_NONE))
    if not ctx: raise SystemExit('EGL no crea el contexto OpenGL 3.3')
    EGL.eglMakeCurrent(d, EGL.EGL_NO_SURFACE, EGL.EGL_NO_SURFACE, ctx)
    print('GL:', G.glGetString(G.GL_RENDERER).decode(), '·', G.glGetString(G.GL_VERSION).decode())

TA = {'Float32Array': np.float32, 'Uint16Array': np.uint16, 'Uint32Array': np.uint32, 'Uint8Array': np.uint8, 'Int32Array': np.int32}
def dato(a):
    if isinstance(a, dict):
        if 'ta' in a: return np.frombuffer(base64.b64decode(a['b64']), dtype=TA[a['ta']])
        if 'arr' in a: return [dato(x) for x in a['arr']]
    return a

class Reproductor:
    def __init__(self, out, video=None, cada=1):
        self.obj = {}; self.loc = {}; self.out = out; self.def_fbo = None; self.def_size = (0, 0); self.prog_of_loc = {}; self.vao0 = None
        self.fotos = []; self.video = video; self.cada = cada; self.n = 0
    def o(self, a):
        if a is None: return 0
        if isinstance(a, dict) and 'id' in a: return self.obj[a['id']]
        return a
    def L(self, a): return self.loc.get(a['loc'], -1) if a else -1
    def defecto(self, w, h):
        if self.def_size == (w, h) and self.def_fbo: return
        f = G.glGenFramebuffers(1); G.glBindFramebuffer(G.GL_FRAMEBUFFER, f)
        c = G.glGenRenderbuffers(1); G.glBindRenderbuffer(G.GL_RENDERBUFFER, c); G.glRenderbufferStorage(G.GL_RENDERBUFFER, G.GL_RGBA8, w, h)
        G.glFramebufferRenderbuffer(G.GL_FRAMEBUFFER, G.GL_COLOR_ATTACHMENT0, G.GL_RENDERBUFFER, c)
        dr = G.glGenRenderbuffers(1); G.glBindRenderbuffer(G.GL_RENDERBUFFER, dr); G.glRenderbufferStorage(G.GL_RENDERBUFFER, G.GL_DEPTH_COMPONENT24, w, h)
        G.glFramebufferRenderbuffer(G.GL_FRAMEBUFFER, G.GL_DEPTH_ATTACHMENT, G.GL_RENDERBUFFER, dr)
        self.def_fbo, self.def_size = f, (w, h)
    def run(self, log):
        for e in log: self.uno(e)
    def uno(self, e):
            k, a = e[0], [dato(x) for x in e[1]]
            h = getattr(self, 'c_' + k, None)
            if h: h(a, e)
            else: self.generico(k, a)
    def generico(self, k, a):
        fn = getattr(G, 'gl' + k[0].upper() + k[1:], None)
        if fn is None: print('  (sin equivalente)', k); return
        fn(*[self.o(x) for x in a])
    # --- objetos ---
    def c_createShader(self, a, e): self.obj[e[2]] = G.glCreateShader(a[0])
    def c_createProgram(self, a, e): self.obj[e[2]] = G.glCreateProgram()
    def c_createBuffer(self, a, e): self.obj[e[2]] = G.glGenBuffers(1)
    def c_createVertexArray(self, a, e): self.obj[e[2]] = G.glGenVertexArrays(1)
    def c_createTexture(self, a, e): self.obj[e[2]] = G.glGenTextures(1)
    def c_createFramebuffer(self, a, e): self.obj[e[2]] = G.glGenFramebuffers(1)
    def c_shaderSource(self, a, e):
        src = a[1].replace('#version 300 es', '#version 330 core', 1); self.src = getattr(self, 'src', {}); self.src[a[0]['id']] = src
        G.glShaderSource(self.o(a[0]), src)
    def c_compileShader(self, a, e):
        s = self.o(a[0]); G.glCompileShader(s)
        if not G.glGetShaderiv(s, G.GL_COMPILE_STATUS):
            print(G.glGetShaderInfoLog(s).decode()); raise SystemExit('un sombreador no compila')
    def c_linkProgram(self, a, e):
        p = self.o(a[0]); G.glLinkProgram(p)
        if not G.glGetProgramiv(p, G.GL_LINK_STATUS): print(G.glGetProgramInfoLog(p).decode()); raise SystemExit('un programa no enlaza')
    def c_getUniformLocation(self, a, e): self.loc[e[2]] = G.glGetUniformLocation(self.o(a[0]), a[1])
    def c_bindFramebuffer(self, a, e): G.glBindFramebuffer(a[0], self.o(a[1]) if a[1] else self.def_fbo)
    def c_bindVertexArray(self, a, e): G.glBindVertexArray(self.o(a[0]))
    def c_bufferData(self, a, e): G.glBufferData(a[0], a[1].nbytes, a[1], a[2])
    def c_vertexAttribPointer(self, a, e): G.glVertexAttribPointer(a[0], a[1], a[2], a[3], a[4], ctypes.c_void_p(a[5]))
    def c_drawElements(self, a, e): G.glDrawElements(a[0], a[1], a[2], ctypes.c_void_p(a[3]))
    def c_drawElementsInstanced(self, a, e): G.glDrawElementsInstanced(a[0], a[1], a[2], ctypes.c_void_p(a[3]), a[4])
    def c_texImage2D(self, a, e): G.glTexImage2D(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], None)
    def c_drawBuffers(self, a, e): b = a[0]; G.glDrawBuffers(len(b), np.array(b, dtype=np.uint32))
    def c_deleteFramebuffer(self, a, e): G.glDeleteFramebuffers(1, [self.o(a[0])])
    def c_deleteTexture(self, a, e): G.glDeleteTextures(1, [self.o(a[0])])
    def c_viewport(self, a, e): G.glViewport(*a)
    # --- uniformes ---
    def c_uniform1f(self, a, e): G.glUniform1f(self.L(a[0]), a[1])
    def c_uniform1i(self, a, e): G.glUniform1i(self.L(a[0]), a[1])
    def c_uniform2fv(self, a, e): v = np.asarray(a[1], np.float32); G.glUniform2fv(self.L(a[0]), len(v) // 2, v)
    def c_uniform3fv(self, a, e): v = np.asarray(a[1], np.float32); G.glUniform3fv(self.L(a[0]), len(v) // 3, v)
    def c_uniform4fv(self, a, e): v = np.asarray(a[1], np.float32); G.glUniform4fv(self.L(a[0]), len(v) // 4, v)
    def c_uniform1fv(self, a, e): v = np.asarray(a[1], np.float32); G.glUniform1fv(self.L(a[0]), len(v), v)
    def c_uniformMatrix4fv(self, a, e): v = np.asarray(a[2], np.float32); G.glUniformMatrix4fv(self.L(a[0]), len(v) // 16, G.GL_FALSE, v)
    # --- lienzo y cuadros ---
    def c___lienzo(self, a, e): self.defecto(int(a[0]), int(a[1]))
    def c___cuadro(self, a, e):
        t, w, h = a; G.glBindFramebuffer(G.GL_FRAMEBUFFER, self.def_fbo); G.glFinish()
        px = G.glReadPixels(0, 0, w, h, G.GL_RGBA, G.GL_UNSIGNED_BYTE)
        img = Image.frombytes('RGBA', (w, h), px).transpose(Image.FLIP_TOP_BOTTOM).convert('RGB')
        err = G.glGetError(); self.n += 1
        if self.video:                       # vídeo: el cuadro va a ffmpeg; uno de cada «cada» se guarda para la hoja
            self.video.stdin.write(img.tobytes())
            if (self.n - 1) % self.cada: return
        p = os.path.join(self.out, f't{float(t):06.2f}.png'); img.save(p); self.fotos.append(p)
        print(f'  t={t} → {os.path.basename(p)}' + (f'  (glGetError {err})' if err else ''), flush=True)

def hoja(fotos, out, cols=3):
    ims = [Image.open(p) for p in fotos]; w, h = ims[0].size; s = 1 if w <= 640 else 640 / w
    tw, th = int(w * s), int(h * s); rows = (len(ims) + cols - 1) // cols
    H = Image.new('RGB', (tw * min(cols, len(ims)), th * rows), (20, 20, 20))
    for i, im in enumerate(ims): H.paste(im.resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
    p = os.path.join(out, 'hoja.png'); H.save(p); return p

def main():
    a = args(); os.makedirs(a['out'], exist_ok=True)
    tmp = tempfile.mkdtemp()
    fc = os.path.join(tmp, 'k.json')
    K = G.K if CTYPES else {k[3:]: int(getattr(G, k)) for k in dir(G) if k.startswith('GL_') and isinstance(getattr(G, k), int)}
    json.dump(K, open(fc, 'w'))
    contexto(); t0 = time.time()
    vid = None
    if a['video']:
        fps = a['t'].split(':')[2] if a['t'].count(':') == 2 else '24'
        vid = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f"{a['w']}x{a['h']}", '-r', fps, '-i', '-',
                                '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', a['video']], stdin=subprocess.PIPE)
    # el motor corre en Node y manda cada llamada por una tubería (una línea JSON); aquí se reproduce al vuelo
    pr = subprocess.Popen(['node', os.path.join(HERE, 'grabar.js'), fc, '-', a['t'], str(a['w']), str(a['h']), a['estilo'], a['peli']],
                          stdout=subprocess.PIPE, stderr=open(os.path.join(tmp, 'grabar.log'), 'w'), text=True, bufsize=1 << 20)
    R = Reproductor(a['out'], vid, a['cada'] if vid else 1)
    log = os.path.join(tmp, 'grabar.log')
    try:
        for linea in pr.stdout:
            if linea.strip(): R.uno(json.loads(linea))
    except json.JSONDecodeError:
        pass                                    # el motor cayó a medio cuadro: abajo se muestra por qué
    if pr.wait():
        sys.stderr.write(open(log).read()[-4000:]); sys.exit('el motor falló (arriba, el final de su registro)')
    if pr.wait():
        sys.stderr.write(open(os.path.join(tmp, 'grabar.log')).read()[-3000:]); raise SystemExit('grabar.js falló')
    print(f'{R.n} cuadros en {time.time() - t0:.1f} s ({(time.time() - t0) / max(1, R.n):.2f} s por cuadro en la CPU)')
    if vid: vid.stdin.close(); vid.wait(); print('vídeo:', a['video'])
    if R.fotos: print('hoja de contactos:', hoja(R.fotos, a['out']))

if __name__ == '__main__':
    main()

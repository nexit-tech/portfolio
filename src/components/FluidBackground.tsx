import { useEffect, useRef, useState } from 'react'

/**
 * Fundo de "fumaça fluida" em WebGL — campo de densidade advectado por um fluxo
 * curl-noise, com o ponteiro injetando e empurrando a fumaça. Self-contained,
 * sem dependências externas nem marca d'água. Ping-pong em texturas RGBA8
 * (sem extensões de float → roda em qualquer GPU/WebGL1 ou 2).
 *
 * Se o WebGL não estiver disponível, cai num fallback de aurora (CSS).
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = m * p; a *= 0.5; }
  return s;
}
vec2 curl(vec2 p){
  float e = 0.06;
  float x1 = fbm(p + vec2(e, 0.0)), x2 = fbm(p - vec2(e, 0.0));
  float y1 = fbm(p + vec2(0.0, e)), y2 = fbm(p - vec2(0.0, e));
  return vec2(y1 - y2, -(x1 - x2)) / (2.0 * e);
}
`

const UPDATE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uPrev;
uniform vec2 uTexel;   // 1 / simSize
uniform float uTime;
uniform float uAspect; // simW / simH
uniform vec2 uMouse;   // uv 0..1
uniform vec2 uMouseVel;
${NOISE}
void main() {
  vec2 uv = vUv;
  vec2 p = vec2(uv.x * uAspect, uv.y);

  // fluxo base — evolução em órbita lenta (sem direção fixa → nada de "cair")
  vec2 flow = curl(p * 2.2 + 0.6 * vec2(sin(uTime * 0.05), cos(uTime * 0.043)));

  // advecção semi-lagrangiana (estável); passo pequeno = fumaça calma
  vec2 back = uv - flow * uTexel * 3.0;
  float d = texture2D(uPrev, back).r;

  // dissipação (surge e some)
  d *= 0.988;

  // rastro do ponteiro — só injeta no caminho do cursor (não empurra o campo)
  vec2 md = (uv - uMouse) * vec2(uAspect, 1.0);
  float mInf = exp(-dot(md, md) / 0.007);
  d += mInf * min(length(uMouseVel) * 70.0, 0.40);

  // ambiente sutil — mantém a fumaça viva sem o mouse
  vec2 a1 = vec2(0.5 + 0.30 * sin(uTime * 0.09), 0.5 + 0.26 * cos(uTime * 0.07));
  vec2 d1 = (uv - a1) * vec2(uAspect, 1.0);
  d += 0.017 * exp(-dot(d1, d1) / 0.017);
  vec2 a2 = vec2(0.5 + 0.34 * sin(uTime * 0.05 + 2.0), 0.5 + 0.28 * cos(uTime * 0.04 + 1.0));
  vec2 d2 = (uv - a2) * vec2(uAspect, 1.0);
  d += 0.013 * exp(-dot(d2, d2) / 0.022);

  gl_FragColor = vec4(vec3(clamp(d, 0.0, 1.0)), 1.0);
}
`

const DISPLAY = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uDensity;
uniform float uIntensity;
uniform float uOverlay;
void main() {
  float d = texture2D(uDensity, vUv).r;
  float dd = smoothstep(0.10, 0.95, d);
  if (uOverlay > 0.5) {
    // modo overlay: fumaça transparente por cima de outro conteúdo
    vec3 smoke = vec3(0.72, 0.74, 0.80);
    gl_FragColor = vec4(smoke, dd * uIntensity);
  } else {
    // modo opaco: fumaça sobre fundo escuro (hero)
    vec3 bg = vec3(0.02, 0.02, 0.026);
    vec3 smoke = vec3(0.34, 0.36, 0.42);
    gl_FragColor = vec4(mix(bg, smoke, dd * 0.58 * uIntensity), 1.0);
  }
}
`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error('shader error:', gl.getShaderInfoLog(sh))
    gl.deleteShader(sh)
    return null
  }
  return sh
}

function program(gl: WebGLRenderingContext, vsrc: string, fsrc: string) {
  const vs = compile(gl, gl.VERTEX_SHADER, vsrc)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fsrc)
  if (!vs || !fs) return null
  const p = gl.createProgram()!
  gl.attachShader(p, vs)
  gl.attachShader(p, fs)
  gl.bindAttribLocation(p, 0, 'aPos')
  gl.linkProgram(p)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.error('link error:', gl.getProgramInfoLog(p))
    gl.deleteProgram(p)
    return null
  }
  return p
}

type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer }

export default function FluidBackground({
  interactive = true,
  intensity = 1,
  overlay = false,
}: {
  interactive?: boolean
  intensity?: number
  overlay?: boolean
} = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const opts: WebGLContextAttributes = {
      alpha: overlay,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      premultipliedAlpha: false,
      powerPreference: 'low-power',
    }
    const gl = (canvas.getContext('webgl2', opts) ||
      canvas.getContext('webgl', opts)) as WebGLRenderingContext | null
    if (!gl) {
      setFailed(true)
      return
    }

    const updateProg = program(gl, VERT, UPDATE)
    const displayProg = program(gl, VERT, DISPLAY)
    if (!updateProg || !displayProg) {
      setFailed(true)
      return
    }

    // fullscreen triangle-strip quad
    const quad = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    const u = {
      prev: gl.getUniformLocation(updateProg, 'uPrev'),
      texel: gl.getUniformLocation(updateProg, 'uTexel'),
      time: gl.getUniformLocation(updateProg, 'uTime'),
      aspect: gl.getUniformLocation(updateProg, 'uAspect'),
      mouse: gl.getUniformLocation(updateProg, 'uMouse'),
      mouseVel: gl.getUniformLocation(updateProg, 'uMouseVel'),
      density: gl.getUniformLocation(displayProg, 'uDensity'),
      intensity: gl.getUniformLocation(displayProg, 'uIntensity'),
      overlay: gl.getUniformLocation(displayProg, 'uOverlay'),
    }

    let simW = 1
    let simH = 1
    let a: Target | null = null
    let b: Target | null = null

    function makeTarget(w: number, h: number): Target {
      const tex = gl!.createTexture()!
      gl!.bindTexture(gl!.TEXTURE_2D, tex)
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, w, h, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE)
      const fbo = gl!.createFramebuffer()!
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo)
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, tex, 0)
      gl!.viewport(0, 0, w, h)
      gl!.clearColor(0, 0, 0, 1)
      gl!.clear(gl!.COLOR_BUFFER_BIT)
      return { tex, fbo }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const cssW = canvas!.clientWidth || window.innerWidth
      const cssH = canvas!.clientHeight || window.innerHeight
      const pxW = Math.max(1, Math.round(cssW * dpr))
      const pxH = Math.max(1, Math.round(cssH * dpr))
      if (canvas!.width !== pxW || canvas!.height !== pxH) {
        canvas!.width = pxW
        canvas!.height = pxH
      }
      const nw = Math.max(64, Math.min(512, Math.round((cssW * 0.5) / 32) * 32))
      const nh = Math.max(64, Math.round((nw * cssH) / Math.max(1, cssW) / 32) * 32)
      if (nw !== simW || nh !== simH || !a || !b) {
        simW = nw
        simH = nh
        if (a) {
          gl!.deleteTexture(a.tex)
          gl!.deleteFramebuffer(a.fbo)
        }
        if (b) {
          gl!.deleteTexture(b.tex)
          gl!.deleteFramebuffer(b.fbo)
        }
        a = makeTarget(simW, simH)
        b = makeTarget(simW, simH)
      }
    }
    resize()
    window.addEventListener('resize', resize)

    // ponteiro (o canvas é pointer-events-none → ouvimos no window)
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, vx: 0, vy: 0, seen: false }
    function onMove(clientX: number, clientY: number) {
      const r = canvas!.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) return
      mouse.tx = (clientX - r.left) / r.width
      mouse.ty = 1.0 - (clientY - r.top) / r.height
      mouse.seen = true
    }
    const onMouse = (e: MouseEvent) => onMove(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      if (e.touches.length) onMove(e.touches[0].clientX, e.touches[0].clientY)
    }
    if (interactive) {
      window.addEventListener('mousemove', onMouse, { passive: true })
      window.addEventListener('touchmove', onTouch, { passive: true })
    }

    const start = performance.now()
    let raf = 0
    let running = true

    function frame(now: number) {
      if (!running || !a || !b) return
      const t = (now - start) / 1000

      // suaviza o ponteiro e estima velocidade
      const px = mouse.x
      const py = mouse.y
      mouse.x += (mouse.tx - mouse.x) * 0.2
      mouse.y += (mouse.ty - mouse.y) * 0.2
      mouse.vx = mouse.x - px
      mouse.vy = mouse.y - py
      const vlen = Math.hypot(mouse.vx, mouse.vy)
      if (vlen > 0.02) {
        mouse.vx = (mouse.vx / vlen) * 0.02
        mouse.vy = (mouse.vy / vlen) * 0.02
      }

      // passo de simulação: lê `a`, escreve `b`
      gl!.useProgram(updateProg)
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, b!.fbo)
      gl!.viewport(0, 0, simW, simH)
      gl!.activeTexture(gl!.TEXTURE0)
      gl!.bindTexture(gl!.TEXTURE_2D, a!.tex)
      gl!.uniform1i(u.prev, 0)
      gl!.uniform2f(u.texel, 1 / simW, 1 / simH)
      gl!.uniform1f(u.time, t)
      gl!.uniform1f(u.aspect, simW / simH)
      gl!.uniform2f(u.mouse, mouse.seen ? mouse.x : -10, mouse.seen ? mouse.y : -10)
      gl!.uniform2f(u.mouseVel, mouse.seen ? mouse.vx : 0, mouse.seen ? mouse.vy : 0)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)

      // swap
      const tmp = a
      a = b
      b = tmp

      // display: lê `a` → canvas
      gl!.useProgram(displayProg)
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, null)
      gl!.viewport(0, 0, canvas!.width, canvas!.height)
      gl!.activeTexture(gl!.TEXTURE0)
      gl!.bindTexture(gl!.TEXTURE_2D, a!.tex)
      gl!.uniform1i(u.density, 0)
      gl!.uniform1f(u.intensity, intensity)
      gl!.uniform1f(u.overlay, overlay ? 1 : 0)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onLost = (e: Event) => {
      e.preventDefault()
      running = false
      cancelAnimationFrame(raf)
      setFailed(true) // após perda de contexto (comum em mobile) mostra o fallback CSS
    }
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      canvas.removeEventListener('webglcontextlost', onLost)
      if (a) {
        gl.deleteTexture(a.tex)
        gl.deleteFramebuffer(a.fbo)
      }
      if (b) {
        gl.deleteTexture(b.tex)
        gl.deleteFramebuffer(b.fbo)
      }
      gl.deleteBuffer(quad)
      gl.deleteProgram(updateProg)
      gl.deleteProgram(displayProg)
    }
  }, [interactive, intensity, overlay])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className={failed ? 'hidden' : 'h-full w-full'} />
      {failed && (
        <>
          <div
            className="aurora-blob"
            style={{
              width: '58vw',
              height: '58vw',
              left: '6%',
              top: '4%',
              background: 'radial-gradient(circle, rgba(120,120,130,0.30), transparent 68%)',
              animation: 'aurora1 17s ease-in-out infinite',
            }}
          />
          <div
            className="aurora-blob"
            style={{
              width: '62vw',
              height: '62vw',
              right: '4%',
              bottom: '-14%',
              background: 'radial-gradient(circle, rgba(150,150,160,0.22), transparent 70%)',
              animation: 'aurora3 24s ease-in-out infinite',
            }}
          />
        </>
      )}
    </div>
  )
}

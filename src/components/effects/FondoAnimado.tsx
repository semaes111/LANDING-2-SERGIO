import { useEffect, useRef } from 'react'
import { useCerca } from '../../hooks/useCerca'
import { useMovimientoReducido } from '../../hooks/useMovimientoReducido'

const VERTICES = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const COLORES = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float time;
out vec4 salida;

void main() {
  vec2 coord = gl_FragCoord.xy / resolution;
  vec2 st = coord;
  coord *= 10.0;

  float len;
  for (int i = 0; i < 5; i++) {
    len = length(vec2(coord.x, coord.y));
    coord.x += cos(coord.y + sin(len)) + cos(time * 0.07) * 0.2;
    coord.y += sin(coord.x + cos(len)) + sin(time * 0.1);
  }

  len *= cos(len * 0.4);
  len -= 10.0;

  for (float i = 0.0; i < 5.0; i++) {
    len += 1.0 / abs(mod(st.x, 0.09 * i) * 200.0) * 1.0;
  }

  float r = cos(len + 0.2) * 0.4 + 0.5;
  float g = cos(len + 0.1) * 0.4 + 0.5;
  float b = cos(len - 0.05) * 0.45 + 0.55;

  vec3 color = vec3(r, g, b);
  color = smoothstep(0.1, 0.9, color);
  color *= 0.7;

  salida = vec4(color, 1.0);
}
`

type Dibujo = { gl: WebGL2RenderingContext; tamano: WebGLUniformLocation | null; tiempo: WebGLUniformLocation | null }

function preparar(canvas: HTMLCanvasElement): Dibujo | null {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false })
  if (!gl) return null
  const programa = gl.createProgram()
  for (const [tipo, codigo] of [
    [gl.VERTEX_SHADER, VERTICES],
    [gl.FRAGMENT_SHADER, COLORES],
  ] as const) {
    const shader = gl.createShader(tipo)
    if (!shader) return null
    gl.shaderSource(shader, codigo)
    gl.compileShader(shader)
    gl.attachShader(programa, shader)
  }
  gl.linkProgram(programa)
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null
  gl.useProgram(programa)

  // Un triángulo que cubre todo el lienzo
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const posicion = gl.getAttribLocation(programa, 'position')
  gl.enableVertexAttribArray(posicion)
  gl.vertexAttribPointer(posicion, 2, gl.FLOAT, false, 0, 0)

  return { gl, tamano: gl.getUniformLocation(programa, 'resolution'), tiempo: gl.getUniformLocation(programa, 'time') }
}

/** Fondo de color en movimiento. Solo dibuja mientras está en pantalla. Sin WebGL se queda el fondo negro. */
export default function FondoAnimado() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dibujoRef = useRef<Dibujo | null>(null)
  const visible = useCerca(canvasRef)
  const reducido = useMovimientoReducido()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !visible) return
    dibujoRef.current ??= preparar(canvas)
    if (!dibujoRef.current) return
    const { gl, tamano, tiempo } = dibujoRef.current

    let rafId = 0
    const dibujar = () => {
      const { clientWidth: ancho, clientHeight: alto } = canvas
      const densidad = Math.min(window.devicePixelRatio, 2)
      const w = Math.floor(ancho * densidad)
      const h = Math.floor(alto * densidad)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      gl.uniform2f(tamano, ancho, alto)
      gl.uniform1f(tiempo, performance.now() / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reducido) rafId = requestAnimationFrame(dibujar)
    }
    dibujar()
    return () => cancelAnimationFrame(rafId)
  }, [visible, reducido])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  )
}

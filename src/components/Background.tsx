import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/hooks'
import { cssColor, usePaletteKey } from '../lib/theme'

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'
const fragment = `
precision mediump float;
uniform vec2 res, mouse;
uniform float time, strength;
uniform vec3 a, b;
void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / res.y;
  float pull = 0.12 * exp(-3.0 * length(p - mouse));
  vec3 color = vec3(0.0);
  float alpha = 0.0;
  for (int i = 0; i < 7; i++) {
    float k = float(i);
    float y = 0.34 * sin(p.x * (1.1 + k * 0.17) + time * (0.12 + k * 0.015) + k * 1.9)
            + 0.12 * sin(p.x * 3.3 - time * 0.2 + k) + pull;
    float glow = 0.0022 / (abs(p.y - y) + 0.004);
    color += mix(a, b, k / 6.0) * glow;
    alpha += glow;
  }
  float fade = smoothstep(0.0, 0.35, uv.x) * smoothstep(1.0, 0.55, uv.x) * 0.7 + 0.3;
  alpha = clamp(alpha * fade * strength, 0.0, 1.0);
  gl_FragColor = vec4(color / max(alpha, 1.0) * fade * strength, alpha);
}`

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number]

/** Fibras de luz em WebGL atrás da página. */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null)
  const palette = usePaletteKey()
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true })
    if (!gl) return
    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const u = (name: string) => gl.getUniformLocation(program, name)
    gl.uniform3f(u('a'), ...rgb(cssColor('--accent')))
    gl.uniform3f(u('b'), ...rgb(cssColor('--accent-2')))
    gl.uniform1f(u('strength'), palette.startsWith('light') ? 0.35 : 0.55)

    const mouse = [0, 0]
    const onMove = (event: PointerEvent) => {
      mouse[0] = (event.clientX - innerWidth / 2) / innerHeight
      mouse[1] = (innerHeight / 2 - event.clientY) / innerHeight
    }
    const resize = () => {
      // Meia resolução: o brilho é difuso e a GPU agradece.
      canvas.width = innerWidth / 2
      canvas.height = innerHeight / 2
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(u('res'), canvas.width, canvas.height)
      if (reduced) draw(0)
    }
    let frame = 0
    function draw(now: number) {
      gl!.uniform1f(u('time'), now / 1000)
      gl!.uniform2f(u('mouse'), mouse[0], mouse[1])
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    resize()
    if (!reduced) frame = requestAnimationFrame(draw)
    addEventListener('resize', resize)
    addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
    }
  }, [palette, reduced])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}

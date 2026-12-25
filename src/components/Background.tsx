import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/hooks'
import { cssColor, usePaletteKey } from '../lib/theme'

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'
const fragment = `
precision mediump float;
uniform vec2 res, mouse;
uniform float time, strength;
uniform vec3 a, b;
float line(vec2 g) {
  vec2 d = abs(fract(g - 0.5) - 0.5);
  return 1.0 - smoothstep(0.0, 0.025, min(d.x, d.y));
}
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / res.y;
  vec3 color = vec3(0.0);
  // piso do mapa em perspectiva, andando na direção de quem olha
  float depth = -0.08 - p.y;
  float alpha = 0.0;
  if (depth > 0.0) {
    vec2 g = vec2((p.x - mouse.x * 0.15) / depth, 0.6 / depth + time * 0.35) * 2.2;
    float fade = smoothstep(0.0, 0.35, depth);
    float l = line(g) * fade;
    color += a * l;
    alpha += l * 0.6;
  }
  // radar seguindo o cursor
  vec2 r = p - mouse;
  float dist = length(r);
  float ring = smoothstep(0.004, 0.0, abs(dist - fract(time * 0.25) * 0.7)) * (1.0 - fract(time * 0.25));
  float sweep = pow(fract(atan(r.y, r.x) / 6.2832 - time * 0.2), 12.0) * smoothstep(0.35, 0.0, dist);
  color += b * (ring + sweep * 0.6);
  alpha += ring * 0.6 + sweep * 0.35;
  alpha = clamp(alpha * strength, 0.0, 1.0);
  gl_FragColor = vec4(color * strength, alpha);
}`

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number]

/** Mapa tático em WebGL atrás da página: piso em grade e radar no cursor. */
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
    gl.uniform1f(u('strength'), palette.startsWith('light') ? 0.35 : 0.45)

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

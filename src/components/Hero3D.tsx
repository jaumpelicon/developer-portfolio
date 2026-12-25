import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useLoader, useThree, type ThreeEvent } from '@react-three/fiber'
import { Box3, Group, Mesh } from 'three'
import { TTFLoader } from 'three/examples/jsm/loaders/TTFLoader.js'
import { Font } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import fontUrl from '../assets/archivo-800.woff'
import { cssColor, usePaletteKey } from '../lib/theme'

/** Espaço extra em volta do nome para as letras caírem e girarem. */
const BLEED = { top: 160, side: 40, bottom: 60 }
const GRAVITY = 2600

type Placement = { char: string; x: number; baseline: number; width: number; size: number }

/** Lê a posição de cada letra do DOM, para o 3D cair exatamente sobre o texto. */
function measure(host: HTMLElement): Placement[] {
  const origin = host.getBoundingClientRect()
  return Array.from(host.querySelectorAll<HTMLElement>('[data-k]')).map((letter) => {
    const size = parseFloat(getComputedStyle(letter).fontSize)
    // offset* ignora as transformações das animações em andamento
    let left = 0
    let top = 0
    for (let node: HTMLElement | null = letter; node && node !== host; node = node.offsetParent as HTMLElement | null) {
      left += node.offsetLeft
      top += node.offsetTop
    }
    return {
      char: (letter.textContent ?? '').toLocaleUpperCase(),
      x: left + letter.offsetWidth / 2 + BLEED.side - (origin.width + BLEED.side * 2) / 2,
      baseline: (host.offsetHeight + BLEED.top + BLEED.bottom) / 2 - (top + BLEED.top + letter.offsetHeight / 2 + size * 0.345),
      width: letter.offsetWidth,
      size,
    }
  })
}

function Letter({ font, place, index, colors }: { font: Font; place: Placement; index: number; colors: string[] }) {
  const ref = useRef<Mesh>(null)
  const geometry = useMemo(() => {
    const make = (char: string, size: number) => new TextGeometry(char, { font, size, depth: place.size * 0.22, curveSegments: 8, bevelEnabled: false })
    const probe = make('H', 100)
    probe.computeBoundingBox()
    const capRatio = probe.boundingBox!.max.y / 100
    probe.dispose()
    const result = make(place.char, (place.size * 0.69) / capRatio)
    result.computeBoundingBox()
    const box: Box3 = result.boundingBox!
    result.translate(-(box.min.x + box.max.x) / 2, -(place.size * 0.69) / 2, -place.size * 0.22)
    const squeeze = Math.min(1.1, (place.width * 0.94) / Math.max(box.max.x - box.min.x, 1))
    result.scale(squeeze, 1, 1)
    return result
  }, [font, place])
  useEffect(() => () => geometry.dispose(), [geometry])

  const restY = place.baseline + (place.size * 0.69) / 2
  const body = useRef({ y: restY + 500 + Math.random() * 300, vy: 0, spin: (Math.random() - 0.5) * 2.5, vspin: 0, turn: 0, vturn: 0, wait: 0.15 + index * 0.06 })

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30)
    const b = body.current
    if (b.wait > 0) b.wait -= dt
    else {
      b.vy -= GRAVITY * dt
      b.y += b.vy * dt
      if (b.y < restY) {
        b.y = restY
        b.vy = Math.abs(b.vy) < 90 ? 0 : -b.vy * 0.32
      }
      b.vspin += (-b.spin * 90 - b.vspin * 9) * dt
      b.spin += b.vspin * dt
      b.vturn += (-b.turn * 60 - b.vturn * 6) * dt
      b.turn += b.vturn * dt
    }
    ref.current!.position.set(place.x, b.y, 0)
    ref.current!.rotation.set(0, b.turn, b.spin)
  })

  const kick = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    const b = body.current
    if (b.y > restY + 1) return
    b.vy = 520
    b.vturn = 14
  }

  return (
    <mesh ref={ref} geometry={geometry} onPointerOver={kick} onPointerDown={kick}>
      <meshBasicMaterial attach="material-0" color={colors[0]} />
      <meshBasicMaterial attach="material-1" color={colors[1]} />
    </mesh>
  )
}

function Name({ letters, onReady }: { letters: Placement[]; onReady: () => void }) {
  const json = useLoader(TTFLoader, fontUrl)
  const font = useMemo(() => new Font(json as never), [json])
  const palette = usePaletteKey()
  const colors = useMemo(() => (palette ? [cssColor('--ink'), cssColor('--accent')] : []), [palette])
  const group = useRef<Group>(null)
  const size = useThree((state) => state.size)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    onReady()
    const onMove = (event: PointerEvent) => {
      pointer.current = { x: event.clientX / innerWidth - 0.5, y: event.clientY / innerHeight - 0.5 }
    }
    addEventListener('pointermove', onMove)
    return () => removeEventListener('pointermove', onMove)
  }, [onReady])

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-6 * delta)
    const g = group.current!
    g.rotation.y += (pointer.current.x * 0.22 - g.rotation.y) * k
    g.rotation.x += (pointer.current.y * 0.3 - g.rotation.x) * k
  })

  return (
    <group ref={group} key={size.width}>
      {letters.map((place, index) => (
        <Letter key={`${index}${place.char}${place.x}`} font={font} place={place} index={index} colors={colors} />
      ))}
    </group>
  )
}

export default function Hero3D({ hostRef, onReady }: { hostRef: RefObject<HTMLElement | null>; onReady: () => void }) {
  const [letters, setLetters] = useState<Placement[]>([])
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const host = hostRef.current!
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setLetters(measure(host)))
    }
    void document.fonts.ready.then(update)
    const resize = new ResizeObserver(update)
    resize.observe(host)
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    seen.observe(host)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
    }
  }, [hostRef])

  if (!letters.length) return null

  return (
    <div aria-hidden className="absolute" style={{ top: -BLEED.top, bottom: -BLEED.bottom, left: -BLEED.side, right: -BLEED.side }}>
      <Canvas orthographic flat dpr={[1, 2]} frameloop={visible ? 'always' : 'never'} camera={{ position: [0, 0, 1000], near: 1, far: 3000, zoom: 1 }}>
        <Name letters={letters} onReady={onReady} />
      </Canvas>
    </div>
  )
}

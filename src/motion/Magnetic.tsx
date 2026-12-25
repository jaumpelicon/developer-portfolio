import type { PointerEvent, ReactNode } from 'react'
import { motion, useSpring } from 'motion/react'
import { useFinePointer, useReducedMotion } from '../lib/hooks'

const spring = { stiffness: 260, damping: 18, mass: 0.4 }

export function Magnetic({ children, intensity = 0.3 }: { children: ReactNode; intensity?: number }) {
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = fine && !reduced

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * intensity)
    y.set((event.clientY - rect.top - rect.height / 2) * intensity)
  }

  return (
    <motion.div
      className="inline-block"
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { motion, useSpring } from 'motion/react'
import { useFinePointer, useReducedMotion } from '../lib/hooks'

const spring = { stiffness: 220, damping: 22, mass: 0.6 }

/** Inclina o cartão na direção do cursor e revela placas coloridas atrás dele. */
export function Tilt({ children, degrees = 9, className = '' }: { children: ReactNode; degrees?: number; className?: string }) {
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  const lift = useSpring(0, spring)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = fine && !reduced

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 2 * degrees)
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -2 * degrees)
    lift.set(1)
  }
  const reset = () => [rotateX, rotateY, lift].forEach((value) => value.set(0))

  return (
    <div className={`[perspective:1000px] ${className}`} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        style={{ rotateX, rotateY, '--lift': lift } as never}
      >
        {[1, 2, 3].map((z) => (
          <span key={z} aria-hidden className="plate" style={{ '--z': z } as CSSProperties} />
        ))}
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  )
}

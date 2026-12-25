import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react'
import { useReducedMotion } from '../lib/hooks'

/** Faixa contínua que acelera e inverte conforme a velocidade da rolagem. */
function Row({ items, speed }: { items: string[]; speed: number }) {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-1000, 0, 1000], [-5, 0, 5], { clamp: false })
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`)
  const direction = useRef(1)
  const reduced = useReducedMotion()

  useAnimationFrame((_, delta) => {
    if (reduced) return
    const factor = boost.get()
    if (factor) direction.current = Math.sign(factor)
    base.set(base.get() + direction.current * speed * (1 + Math.abs(factor)) * (Math.min(delta, 50) / 1000))
  })

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} className="flex items-center">
            {items.map((item) => (
              <span key={item} className="marquee-item flex items-center">
                {item}
                <span className="mx-[0.45em] size-[0.22em] rotate-45 bg-accent" />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function Marquee({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2)
  return (
    <div
      role="img"
      aria-label={items.join(', ')}
      className="border-y border-rule py-8 text-[clamp(2rem,5vw,4.25rem)] font-light leading-tight text-mute md:py-12"
    >
      <Row items={items.slice(0, half)} speed={-2} />
      <Row items={items.slice(half)} speed={2} />
    </div>
  )
}

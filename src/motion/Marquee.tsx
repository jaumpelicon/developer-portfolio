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
                <span className="mx-[0.5em] size-[0.3em] rotate-45 bg-current opacity-50" />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/** Duas fitas cruzadas, como as de uma cena de partida. */
export function Marquee({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2)
  return (
    <div role="img" aria-label={items.join(', ')} className="relative overflow-hidden py-14 text-[clamp(1.5rem,3.5vw,2.75rem)] font-extrabold uppercase italic leading-none">
      <div className="-mx-4 -rotate-2 bg-accent py-4 text-paper">
        <Row items={items.slice(0, half)} speed={-2} />
      </div>
      <div className="-mx-4 mt-2 rotate-1 border-y border-rule bg-card py-4 text-ink">
        <Row items={items.slice(half)} speed={2} />
      </div>
    </div>
  )
}

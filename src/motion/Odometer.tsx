import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../lib/hooks'

export function Odometer({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()

  return (
    <span ref={ref} className="inline-flex tabular-nums leading-none">
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span aria-hidden className="inline-flex">
        {Array.from(String(value)).map((digit, column) => (
          <span key={column} className="h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col"
              initial={{ y: '0em' }}
              animate={{ y: inView || reduced ? `-${10 + Number(digit)}em` : '0em' }}
              transition={{ duration: reduced ? 0 : 1.2 + column * 0.2, ease: [0.2, 0.7, 0.1, 1] }}
            >
              {Array.from('01234567890123456789').map((n, i) => (
                <span key={i} className="h-[1em]">{n}</span>
              ))}
            </motion.span>
          </span>
        ))}
        {suffix}
      </span>
    </span>
  )
}

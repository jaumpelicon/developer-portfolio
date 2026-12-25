import { useEffect, useState } from 'react'
import { motion, useMotionValue } from 'motion/react'
import { useFinePointer } from '../lib/hooks'

/** Cursor em mira, com marcador de acerto a cada clique. */
export function Crosshair() {
  const fine = useFinePointer()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const [target, setTarget] = useState(false)
  const [hits, setHits] = useState<{ id: number; x: number; y: number }[]>([])

  useEffect(() => {
    if (!fine) return
    const root = document.documentElement
    root.setAttribute('data-crosshair', '')
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setTarget(Boolean((event.target as Element).closest?.('a, button')))
    }
    const down = (event: PointerEvent) => {
      const id = event.timeStamp
      setHits((list) => [...list.slice(-3), { id, x: event.clientX, y: event.clientY }])
    }
    addEventListener('pointermove', move)
    addEventListener('pointerdown', down)
    return () => {
      root.removeAttribute('data-crosshair')
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', down)
    }
  }, [fine, x, y])

  if (!fine) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        <motion.div animate={{ rotate: target ? 45 : 0, scale: target ? 1.35 : 1 }} className={target ? 'text-accent' : 'text-accent-2'}>
          {['-translate-x-1/2 -translate-y-[11px] h-[7px] w-0.5', '-translate-x-1/2 translate-y-1 h-[7px] w-0.5', '-translate-y-1/2 -translate-x-[11px] w-[7px] h-0.5', '-translate-y-1/2 translate-x-1 w-[7px] h-0.5'].map((arm) => (
            <span key={arm} className={`absolute bg-current shadow-[0_0_2px_#000] ${arm}`} />
          ))}
          <span className="absolute size-0.5 -translate-1/2 bg-current" />
        </motion.div>
      </motion.div>
      {hits.map((hit) => (
        <motion.span
          key={hit.id}
          className="absolute -mt-4 -ml-4 size-8 text-ink"
          style={{ left: hit.x, top: hit.y }}
          initial={{ opacity: 1, scale: 0.5, rotate: 45 }}
          animate={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.35 }}
        >
          {['top-0 left-1/2 h-2 w-0.5', 'bottom-0 left-1/2 h-2 w-0.5', 'left-0 top-1/2 w-2 h-0.5', 'right-0 top-1/2 w-2 h-0.5'].map((arm) => (
            <span key={arm} className={`absolute bg-current ${arm}`} />
          ))}
        </motion.span>
      ))}
    </div>
  )
}

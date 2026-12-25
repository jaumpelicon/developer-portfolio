import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { celebrate, unlock } from '../game/store'
import { useReducedMotion } from '../lib/hooks'

type Origin = { home: HTMLButtonElement; x: number; y: number; size: number }

/** O ponto final do nome: clique e ele sai quicando pela tela. */
export function FullStop() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const [origin, setOrigin] = useState<Origin | null>(null)

  return (
    <>
      <button
        type="button"
        aria-label={t('ui.dot')}
        onClick={(event) => {
          if (reduced) return unlock('dot')
          const home = event.currentTarget
          const rect = home.getBoundingClientRect()
          setOrigin({ home, x: rect.left, y: rect.top, size: rect.width })
        }}
        className={`ml-[0.06em] inline-block cursor-pointer rounded-full transition-transform hover:scale-125 ${origin ? 'opacity-0' : ''}`}
      >
        <span className="dot-cycle block size-[0.18em] rounded-full bg-accent" />
      </button>
      {origin && createPortal(<LooseDot origin={origin} label={t('ui.catch')} onHome={() => setOrigin(null)} />, document.body)}
    </>
  )
}

function LooseDot({ origin, label, onHome }: { origin: Origin; label: string; onHome: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const home = useRef(onHome)
  home.current = onHome

  useEffect(() => {
    const dot = ref.current!
    let { x, y } = origin
    let vx = (x < innerWidth / 2 ? 1 : -1) * (320 + Math.random() * 320)
    let vy = -1100
    let last = performance.now()
    const start = last
    let frame = requestAnimationFrame(function step(now) {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      vy += 2400 * dt
      x += vx * dt
      y += vy * dt
      const floor = innerHeight - origin.size
      const wall = document.documentElement.clientWidth - origin.size
      if (y > floor) {
        y = floor
        vy = -vy * 0.74
        vx *= 0.93
      }
      if (x < 0 || x > wall) {
        x = Math.min(Math.max(x, 0), wall)
        vx = -vx * 0.8
      }
      dot.style.transform = `translate(${x}px, ${y}px)`
      if (now - start > 8000) return home.current()
      frame = requestAnimationFrame(step)
    })
    dot.focus({ preventScroll: true })
    return () => cancelAnimationFrame(frame)
  }, [origin])

  const catchIt = () => {
    const rect = ref.current!.getBoundingClientRect()
    void celebrate(rect.left / innerWidth, rect.top / innerHeight)
    unlock('dot')
    origin.home.focus({ preventScroll: true })
    onHome()
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onPointerDown={catchIt}
      onClick={catchIt}
      className="fixed top-0 left-0 z-50 cursor-pointer touch-none rounded-full after:absolute after:-inset-4"
      style={{ width: origin.size, height: origin.size, transform: `translate(${origin.x}px, ${origin.y}px)` }}
    >
      <span className="dot-cycle block size-full rounded-full bg-accent" />
    </button>
  )
}

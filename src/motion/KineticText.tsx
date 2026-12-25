import { useEffect, useRef, type CSSProperties, type ElementType } from 'react'
import { useInView } from 'motion/react'
import { useFinePointer, useReducedMotion } from '../lib/hooks'

type Props = {
  text: string
  as?: ElementType
  weight?: number
  width?: number
  /** índice da primeira letra, para encadear a entrada entre linhas */
  offset?: number
  extrude?: boolean
  /** peso e largura acompanham o cursor */
  interactive?: boolean
  className?: string
}

export function KineticText({ text, as: Tag = 'span', weight = 800, width = 100, offset = 0, extrude = true, interactive = true, className = '' }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    const element = ref.current
    if (!element || reduced) return
    if (!inView) {
      element.setAttribute('data-armed', '')
      return
    }
    element.removeAttribute('data-armed')
    element.setAttribute('data-set', '')
    const timer = window.setTimeout(() => element.removeAttribute('data-set'), 900 + (offset + text.length) * 35)
    return () => window.clearTimeout(timer)
  }, [inView, reduced, text, offset])

  // Quanto mais perto o cursor, mais pesada e larga a letra.
  useEffect(() => {
    const element = ref.current
    if (!element || !inView || !fine || reduced || !interactive) return
    const letters = Array.from(element.querySelectorAll<HTMLElement>('[data-k]'))
    let frame = 0
    const onMove = ({ clientX, clientY }: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const sigma = parseFloat(getComputedStyle(element).fontSize) * 0.7
        const pulls = letters.map((letter) => {
          const rect = letter.getBoundingClientRect()
          const distance = Math.hypot(rect.left + rect.width / 2 - clientX, rect.top + rect.height / 2 - clientY)
          return Math.exp(-(distance ** 2) / (2 * sigma ** 2))
        })
        letters.forEach((letter, index) => {
          letter.style.setProperty('--dw', (pulls[index] * (900 - weight)).toFixed(0))
          letter.style.setProperty('--dwd', (pulls[index] * Math.min(18, 125 - width)).toFixed(1))
        })
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [inView, fine, reduced, interactive, text, weight, width])

  let index = offset
  return (
    <Tag
      ref={ref}
      className={`kinetic ${extrude ? 'kinetic-extrude' : ''} ${className}`}
      style={{ '--wght': weight, '--wdth': width } as CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, wordIndex) => (
          <span key={wordIndex}>
            {wordIndex > 0 && ' '}
            <span className="kinetic-word">
              {Array.from(word).map((char) => {
                const i = index++
                return (
                  <span key={i} data-k style={{ '--i': i } as CSSProperties}>
                    {char}
                  </span>
                )
              })}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  )
}

import { Component, lazy, Suspense, useCallback, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { links } from '../content'
import { useFinePointer, useReducedMotion } from '../lib/hooks'
import { KineticText } from '../motion/KineticText'
import { Magnetic } from '../motion/Magnetic'
import { FullStop } from './FullStop'

const Hero3D = lazy(() => import('./Hero3D'))

const hasWebGL = (() => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
})()

/** Se o 3D falhar (GPU, rede), o nome em texto continua na tela. */
class Fallback extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function Hero() {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const use3d = fine && !reduced && hasWebGL
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const onError = useCallback(() => setReady(false), [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.82])
  const opacity = useTransform(scrollYProgress, [0.2, 0.7], [1, 0])

  const [first, last] = [t('hero.name').split(' ').slice(0, 2).join(' '), t('hero.name').split(' ').slice(2).join(' ')]
  const hidden = use3d && ready ? 'opacity-0' : ''

  return (
    <section ref={sectionRef} id="home" className="mx-auto flex min-h-svh max-w-[1440px] flex-col justify-center gap-12 px-4 pt-24 pb-12 sm:px-8 lg:px-12">
      <motion.div style={reduced ? undefined : { scale, opacity }} className="origin-top-left">
        <p className="rise mb-4 font-mono text-sm tracking-widest text-accent">{t('hero.greeting')}</p>
        <div ref={nameRef} className="relative">
          <h1 className="relative text-[clamp(1.9rem,9.6vw,4rem)] sm:text-[clamp(4rem,10.4vw,9.25rem)] leading-[0.9] tracking-[-0.02em] uppercase">
            <span className={`block whitespace-nowrap ${hidden}`}>
              <KineticText text={first} extrude={!use3d} interactive={!use3d} />
            </span>
            <span className="block whitespace-nowrap">
              <span className={hidden}>
                <KineticText text={last} offset={first.length} extrude={!use3d} interactive={!use3d} />
              </span>
              <span className="relative z-10">
                <FullStop />
              </span>
            </span>
          </h1>
          {use3d && (
            <Fallback onError={onError}>
              <Suspense fallback={null}>
                {/* o ponto final precisa continuar clicável por cima do canvas */}
                <div className="pointer-events-none absolute inset-0 [&_canvas]:pointer-events-auto">
                  <Hero3D hostRef={nameRef} onReady={onReady} />
                </div>
              </Suspense>
            </Fallback>
          )}
        </div>
      </motion.div>

      <div className="relative grid gap-10 md:grid-cols-12">
        <div className="rise md:col-span-8 lg:col-span-7" style={{ animationDelay: '600ms' }}>
          <p className="text-2xl font-semibold text-balance md:text-3xl">
            <span className="text-accent">{t('hero.title')}</span> {t('hero.specialization')}{' '}
            <span className="text-accent-3">{t('hero.tech')}</span>
          </p>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-mute">{t('hero.description')}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#projects" className="inline-flex h-12 items-center rounded-full bg-ink px-7 font-semibold text-paper transition-colors hover:bg-accent">
                {t('hero.button')}
              </a>
            </Magnetic>
            {[
              { icon: Github, href: links.github, label: 'GitHub' },
              { icon: Linkedin, href: links.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${links.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <Magnetic key={label} intensity={0.45}>
                <a href={href} aria-label={label} target="_blank" rel="noreferrer" className="grid size-12 place-items-center rounded-full border border-rule bg-card transition-colors hover:border-accent hover:text-accent">
                  <Icon className="size-5" />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
        <a href="#about" className="rise flex items-end gap-2 text-sm font-semibold md:col-span-4 md:justify-self-end" style={{ animationDelay: '900ms' }}>
          <ArrowDown className="size-4 animate-bounce text-accent" />
          {t('ui.scroll')}
        </a>
      </div>
    </section>
  )
}

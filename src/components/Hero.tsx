import { Component, lazy, Suspense, useCallback, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { links } from '../content'
import { useFinePointer, useReducedMotion } from '../lib/hooks'
import { KineticText } from '../motion/KineticText'
import { Magnetic } from '../motion/Magnetic'
import { FullStop } from './FullStop'
import { Odometer } from '../motion/Odometer'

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
        <p className="rise hud-label mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-accent">
          {t('hero.greeting')}
          <span className="flex items-center gap-2 text-accent-2">
            <span className="size-2 animate-pulse bg-accent-2" />
            {t('ui.queue')}
          </span>
        </p>
        <div ref={nameRef} className="relative">
          <h1 className="relative text-[clamp(1.9rem,9.6vw,4rem)] sm:text-[clamp(4rem,10.4vw,9.25rem)] leading-[0.9] uppercase italic">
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
              <a href="#projects" className="cut inline-flex h-16 flex-col justify-center bg-accent px-9 text-paper transition-colors hover:bg-ink">
                <span className="text-lg font-extrabold uppercase italic leading-tight">{t('ui.play')}</span>
                <span className="text-xs font-semibold">{t('hero.button')}</span>
              </a>
            </Magnetic>
            {[
              { icon: Github, href: links.github, label: 'GitHub' },
              { icon: Linkedin, href: links.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${links.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <Magnetic key={label} intensity={0.45}>
                <a href={href} aria-label={label} target="_blank" rel="noreferrer" className="cut-sm grid size-12 place-items-center bg-card transition-colors hover:bg-accent hover:text-paper">
                  <Icon className="size-5" />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
        <div className="rise flex flex-col justify-end gap-4 md:col-span-4 lg:col-start-9" style={{ animationDelay: '900ms' }}>
          <dl className="cut grid grid-cols-3 gap-4 border-l-4 border-accent bg-card/90 p-5">
            {[
              { label: t('ui.experience'), value: <Odometer value={6} suffix="+" /> },
              { label: t('ui.downloads'), value: <Odometer value={100} suffix="k+" /> },
              { label: t('ui.english'), value: 'B2' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-xs text-mute">{stat.label}</dt>
                <dd className="text-3xl font-extrabold leading-none italic">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm italic text-mute">“{t('ui.motto')}”</p>
          <a href="#about" className="hud-label flex items-center gap-2">
            <ArrowDown className="size-4 animate-bounce text-accent" />
            {t('ui.scroll')}
          </a>
        </div>
      </div>
    </section>
  )
}

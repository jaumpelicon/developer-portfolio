import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { links, projects, type Project } from '../content'
import { unlock } from '../game/store'
import { useFinePointer, useReducedMotion } from '../lib/hooks'
import { KineticText } from '../motion/KineticText'
import { Magnetic } from '../motion/Magnetic'
import { Tilt } from '../motion/Tilt'
import { Reveal, Section } from './Section'

const others = projects.filter((p) => !p.featured)
// repetidos para o cilindro ficar cheio
const faces = [...others, ...others]

const curtain = {
  hidden: { clipPath: 'inset(100% 0 0 0)', scale: 1.15 },
  shown: { clipPath: 'inset(0% 0 0 0)', scale: 1, transition: { duration: 1.1, ease: [0.2, 0.7, 0.1, 1] as const } },
}

const seen = new Set<number>()
function markSeen(key: number) {
  seen.add(key)
  if (seen.size === projects.length) unlock('curator')
}

function useProjectText() {
  const { t } = useTranslation()
  return (project: Project) => ({ title: t(`projects.items.${project.key}.title`), description: t(`projects.items.${project.key}.description`) })
}

/** Ícones de app são quadrados: aparecem inteiros sobre um fundo desfocado de si mesmos. */
function Cover({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  const icon = src.includes('mzstatic.com')
  if (failed) return <div className="grid h-full place-items-center bg-card font-mono text-mute">{alt}</div>
  return (
    <div className="relative h-full overflow-hidden">
      {icon && <img src={src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-150 object-cover opacity-50 blur-2xl" />}
      <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} className={icon ? 'relative mx-auto h-full w-auto rounded-3xl object-contain p-8' : 'h-full w-full object-cover'} />
    </div>
  )
}

export function Projects() {
  const { t } = useTranslation()
  const [view, setView] = useState<'sphere' | 'list'>('sphere')
  const reduced = useReducedMotion()
  const current = reduced ? 'list' : view

  return (
    <Section id="projects" title={t('projects.title')} subtitle={t('projects.subtitle')}>
      <div className="grid gap-10 lg:grid-cols-2">
        {projects.filter((p) => p.featured).map((project, index) => (
          <Featured key={project.key} project={project} delay={index * 0.15} />
        ))}
      </div>

      <div className="mt-24 flex flex-wrap items-center justify-between gap-4">
        <KineticText key={t('projects.otherProjects')} as="h3" text={t('projects.otherProjects')} className="text-3xl md:text-4xl" />
        {!reduced && (
          <div className="flex rounded-full border border-rule p-1 text-sm font-semibold">
            {(['sphere', 'list'] as const).map((id) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className="relative cursor-pointer rounded-full px-4 py-2">
                {view === id && <motion.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-ink" />}
                <span className={`relative ${view === id ? 'text-paper' : ''}`}>{t(`ui.${id}`)}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {current === 'sphere' ? <Gallery /> : <List />}

      <div className="mt-14 text-center">
        <Magnetic>
          <a href={links.github} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-accent px-7 font-semibold text-accent transition-colors hover:bg-accent hover:text-paper">
            {t('projects.viewAll')} <ArrowUpRight className="size-4" />
          </a>
        </Magnetic>
      </div>
    </Section>
  )
}

function Links({ project }: { project: Project }) {
  const { t } = useTranslation()
  return (
    <div className="flex gap-3 text-sm font-semibold">
      <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-paper hover:bg-accent">
        {t('ui.store')} <ArrowUpRight className="size-4" />
      </a>
      <a href={links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-rule px-4 py-2 hover:border-accent">
        <Github className="size-4" /> {t('ui.code')}
      </a>
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <li key={tech} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{tech}</li>
      ))}
    </ul>
  )
}

function Featured({ project, delay }: { project: Project; delay: number }) {
  const text = useProjectText()(project)
  return (
    <Reveal delay={delay}>
      <motion.article onViewportEnter={() => markSeen(project.key)} viewport={{ amount: 0.6 }} className="group flex h-full flex-col gap-5">
        <Tilt degrees={7}>
          <motion.a href={project.live} target="_blank" rel="noreferrer" initial="hidden" whileInView="shown" viewport={{ once: true }} className="block aspect-[16/10] overflow-hidden rounded-2xl bg-card">
            {/* quem observa a tela é o link: um elemento recortado em 100% nunca conta como visível */}
            <motion.div className="h-full" variants={curtain}>
              <Cover src={project.image} alt={text.title} />
            </motion.div>
          </motion.a>
        </Tilt>
        <KineticText as="h3" text={text.title} weight={700} className="text-3xl md:text-4xl" />
        <p className="leading-relaxed text-mute">{text.description}</p>
        <Tags items={project.technologies} />
        <Links project={project} />
      </motion.article>
    </Reveal>
  )
}

/** Carrossel 3D: os cartões ficam num cilindro que gira ao arrastar. */
function Gallery() {
  const { t } = useTranslation()
  const text = useProjectText()
  const step = 360 / faces.length
  const rotation = useMotionValue(0)
  const spring = useSpring(rotation, { stiffness: 120, damping: 22 })
  const [active, setActive] = useState(0)
  const drag = useRef<{ x: number; start: number } | null>(null)
  const project = faces[active]

  useEffect(() => {
    return spring.on('change', (value) => {
      setActive(((Math.round(-value / step) % faces.length) + faces.length) % faces.length)
    })
  }, [spring, step])
  useEffect(() => markSeen(project.key), [project.key])

  const snap = (turns: number) => animate(rotation, (Math.round(rotation.get() / step) + turns) * step, { duration: 0.4 })
  const release = () => {
    if (!drag.current) return
    drag.current = null
    void snap(0)
  }
  const move = (event: PointerEvent) => {
    if (drag.current) rotation.set(drag.current.start + (event.clientX - drag.current.x) * 0.35)
  }

  return (
    <div className="mt-10">
      <div
        className="relative h-[20rem] cursor-grab touch-pan-y select-none overflow-hidden [perspective:1400px] active:cursor-grabbing"
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, start: rotation.get() }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateY: spring }} transformTemplate={({ rotateY }) => `translateZ(-340px) rotateY(${rotateY ?? '0deg'})`}>
          {faces.map((item, index) => (
            <div key={index} aria-hidden={index >= others.length} className={`absolute top-6 left-1/2 -ml-32 h-64 w-64 overflow-hidden rounded-2xl border bg-card transition-[opacity,border-color] duration-500 ${index === active ? 'border-accent' : 'border-rule opacity-45'}`} style={{ transform: `rotateY(${index * step}deg) translateZ(340px)`, backfaceVisibility: 'hidden' }}>
              <Cover src={item.image} alt={text(item).title} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button type="button" aria-label={t('ui.previous')} onClick={() => void snap(1)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-rule hover:border-accent">
          <ArrowLeft className="size-4" />
        </button>
        <p className="font-mono text-xs text-mute">{t('ui.drag')}</p>
        <button type="button" aria-label={t('ui.next')} onClick={() => void snap(-1)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-rule hover:border-accent">
          <ArrowRight className="size-4" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={project.key} aria-live="polite" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }} className="mx-auto mt-8 flex min-h-64 max-w-2xl flex-col items-center gap-4 text-center">
          <h4 className="text-2xl font-bold">{text(project).title}</h4>
          <p className="leading-relaxed text-mute">{text(project).description}</p>
          <Tags items={project.technologies} />
          <Links project={project} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/** Lista editorial com prévia que segue o cursor. */
function List() {
  const text = useProjectText()
  const fine = useFinePointer()
  const [active, setActive] = useState<Project | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 28 })
  const springY = useSpring(y, { stiffness: 260, damping: 28 })
  const tilt = useTransform(useVelocity(springX), [-1500, 1500], [-8, 8])

  return (
    <>
      <ol
        className="group/list mt-10 border-t border-rule"
        onPointerMove={(event) => {
          x.set(event.clientX)
          y.set(event.clientY)
        }}
        onPointerLeave={() => setActive(null)}
      >
        {others.map((project, index) => (
          <motion.li
            key={project.key}
            onPointerEnter={() => {
              setActive(project)
              markSeen(project.key)
            }}
            onViewportEnter={() => {
              if (!fine) markSeen(project.key)
            }}
            className="group grid gap-4 border-b border-rule py-7 transition-opacity md:grid-cols-12 md:items-baseline md:group-hover/list:opacity-40 md:hover:!opacity-100 md:focus-within:!opacity-100"
          >
            <span className="font-mono text-sm text-accent md:col-span-1">{String(index + 1).padStart(2, '0')}</span>
            <div className="md:col-span-7">
              <KineticText as="h4" text={text(project).title} weight={700} className="text-[clamp(1.75rem,4vw,3.25rem)] leading-none" />
              <p className="mt-3 max-w-[60ch] text-mute">{text(project).description}</p>
            </div>
            <div className="space-y-4 md:col-span-4">
              <Tags items={project.technologies} />
              <Links project={project} />
            </div>
          </motion.li>
        ))}
      </ol>

      {fine && (
        <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block" style={{ x: springX, y: springY }}>
          <AnimatePresence>
            {active && (
              <motion.div key={active.key} className="absolute -top-28 left-8 h-56 w-80 overflow-hidden rounded-2xl bg-card shadow-2xl" style={{ rotate: tilt }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <Cover src={active.image} alt="" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}

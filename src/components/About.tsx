import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { Code, Coffee, Lightbulb, Medal, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Tilt } from '../motion/Tilt'
import { Reveal, Section } from './Section'

const icons = [Code, Lightbulb, Users, Coffee]

type Match = { place: string; role: string; period: string; rank: string; note: string }

/** Insígnia própria: ganha uma divisa a cada fase da carreira. */
function RankBadge({ level }: { level: number }) {
  return (
    <svg viewBox="0 0 48 52" className="h-14 w-12 shrink-0" aria-hidden>
      <path d="M24 2 45 14v24L24 50 3 38V14Z" className="fill-card stroke-accent" strokeWidth="2.5" />
      {Array.from({ length: level }, (_, i) => (
        <path key={i} d={`M13 ${36 - i * 6}l11-7 11 7`} fill="none" className={level === 5 ? 'stroke-accent-3' : 'stroke-accent'} strokeWidth="3" />
      ))}
    </svg>
  )
}

export function About() {
  const { t } = useTranslation()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 85%', 'end 85%'] })
  const features = t('about.features', { returnObjects: true }) as { title: string; description: string }[]
  const matches = t('ui.timeline', { returnObjects: true }) as Match[]

  return (
    <Section id="about" title={t('about.title')} subtitle={t('about.subtitle')}>
      <Reveal className="grid gap-8 text-lg leading-relaxed lg:grid-cols-2">
        <p>{t('about.description1')}</p>
        <p className="text-mute">{t('about.description2')}</p>
      </Reveal>
      <ul className="mt-8 flex flex-wrap gap-3">
        {(t('about.traits', { returnObjects: true }) as string[]).map((trait) => (
          <li key={trait} className="cut-sm hud-label bg-accent/15 px-4 py-2 text-accent">{trait}</li>
        ))}
      </ul>

      <h3 className="mt-24 mb-8 text-3xl font-extrabold uppercase italic">{t('ui.history')}</h3>
      <ol ref={listRef} className="relative space-y-4">
        <span aria-hidden className="absolute top-0 bottom-0 left-0 w-1 bg-rule" />
        <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute top-0 bottom-0 left-0 w-1 origin-top bg-accent" />
        {matches.map((match, index) => {
          const live = index === matches.length - 1
          return (
            <motion.li key={match.place} className="pl-5" initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.5, ease: [0.2, 0.7, 0.1, 1] }}>
              <div className={`cut group grid gap-4 bg-card/90 p-5 transition-transform hover:translate-x-2 md:grid-cols-12 md:items-center ${live ? 'border-r-4 border-accent-2' : ''}`}>
                <div className="flex items-center gap-4 md:col-span-3">
                  <RankBadge level={index + 1} />
                  <div>
                    <p className="hud-label text-accent">{match.rank}</p>
                    <h4 className="text-2xl font-extrabold uppercase italic leading-tight">{match.place}</h4>
                  </div>
                </div>
                <div className="md:col-span-7">
                  <p className="font-semibold">{match.role}</p>
                  <p className="text-sm leading-relaxed text-mute">{match.note}</p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <p className="font-mono text-xs text-mute">{match.period}</p>
                  {live && (
                    <p className="hud-label mt-2 inline-flex items-center gap-2 text-accent-2">
                      <span className="size-2 animate-pulse bg-accent-2" />
                      {t('ui.current')}
                    </p>
                  )}
                </div>
              </div>
            </motion.li>
          )
        })}
      </ol>

      <h3 className="mt-20 mb-6 text-3xl font-extrabold uppercase italic">{t('ui.medals')}</h3>
      <ul className="grid gap-3 md:grid-cols-2">
        {(t('ui.medalList', { returnObjects: true }) as string[]).map((medal, index) => (
          <Reveal key={medal} delay={index * 0.08}>
            <li className="flex items-center gap-4 border-b border-rule py-4">
              <Medal className="size-6 shrink-0 text-accent-3" />
              {medal}
            </li>
          </Reveal>
        ))}
      </ul>

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = icons[index]
          return (
            <Reveal key={index} delay={index * 0.1}>
              <Tilt className="h-full">
                <div className="cut h-full bg-card p-6">
                  <Icon className="mb-6 size-8 text-accent" />
                  <h3 className="mb-2 text-lg font-bold uppercase">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-mute">{feature.description}</p>
                </div>
              </Tilt>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

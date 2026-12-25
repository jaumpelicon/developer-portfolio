import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { Code, Coffee, Lightbulb, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { companies } from '../content'
import { Odometer } from '../motion/Odometer'
import { Tilt } from '../motion/Tilt'
import { Reveal, Section } from './Section'

const icons = [Code, Lightbulb, Users, Coffee]

export function About() {
  const { t } = useTranslation()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 55%'] })
  const features = t('about.features', { returnObjects: true }) as { title: string; description: string }[]
  const stats = [
    { value: 6, suffix: '+', label: t('ui.experience') },
    { value: 100, suffix: 'k+', label: t('ui.downloads') },
    { value: 5, suffix: '', label: t('ui.apps') },
  ]

  return (
    <Section id="about" title={t('about.title')} subtitle={t('about.subtitle')}>
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="space-y-6 text-lg leading-relaxed lg:col-span-7">
          <p>{t('about.description1')}</p>
          <p className="text-mute">{t('about.description2')}</p>
          <ul className="flex flex-wrap gap-3 pt-2">
            {(t('about.traits', { returnObjects: true }) as string[]).map((trait) => (
              <li key={trait} className="rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">{trait}</li>
            ))}
          </ul>
        </Reveal>

        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="mb-6 font-mono text-sm tracking-widest text-accent">{t('ui.journey')}</h3>
          <ol ref={listRef} className="relative space-y-8 pl-8">
            <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-rule" />
            <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-accent" />
            {['UFMS', ...companies].map((place) => (
              <motion.li key={place} className="relative text-3xl font-bold" initial={{ opacity: 0.25 }} whileInView={{ opacity: 1 }} viewport={{ margin: '0px 0px -30% 0px', once: true }}>
                <span aria-hidden className="absolute top-1/2 -left-8 size-[11px] -translate-y-1/2 rounded-full bg-accent" />
                {place}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      <dl className="mt-20 grid gap-8 border-y border-rule py-10 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-2">
            <dt className="text-mute">{stat.label}</dt>
            <dd className="text-6xl font-extrabold md:text-7xl">
              <Odometer value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = icons[index]
          return (
            <Reveal key={index} delay={index * 0.1}>
              <Tilt className="h-full">
                <div className="h-full rounded-2xl border border-rule bg-card p-6">
                  <Icon className="mb-6 size-8 text-accent" />
                  <h3 className="mb-2 text-lg font-bold">{feature.title}</h3>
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

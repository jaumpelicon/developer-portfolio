import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ai, commerce, skillGroups, tools } from '../content'
import { Odometer } from '../motion/Odometer'
import { Reveal, Section } from './Section'

const SEGMENTS = 20

export function Skills() {
  const { t } = useTranslation()
  const categories = t('skills.categories', { returnObjects: true }) as { title: string }[]

  return (
    <Section id="skills" title={t('skills.title')} subtitle={t('skills.subtitle')}>
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <Reveal key={groupIndex} delay={groupIndex * 0.15}>
            <div className="cut h-full border-t-4 border-accent bg-card/90 p-6">
              <h3 className="mb-6 text-2xl font-extrabold uppercase italic">{categories[groupIndex].title}</h3>
              <ul className="space-y-6">
                {group.map(([name, level]) => (
                  <li key={name} className="group">
                    <div className="mb-2 flex justify-between gap-4">
                      <span className="transition-transform group-hover:translate-x-1">{name}</span>
                      <span className="font-mono text-sm text-accent">
                        <Odometer value={level} suffix="%" />
                      </span>
                    </div>
                    {/* barra de vida segmentada */}
                    <div className="flex h-3 -skew-x-12 gap-0.5" aria-hidden>
                      {Array.from({ length: SEGMENTS }, (_, i) => (
                        <motion.span
                          key={i}
                          className={`flex-1 ${i < Math.round((level / 100) * SEGMENTS) ? 'bg-accent group-hover:bg-accent-2' : 'bg-rule'}`}
                          initial={{ opacity: 0, scaleY: 0 }}
                          whileInView={{ opacity: 1, scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.035, duration: 0.2 }}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {[
        { title: t('skills.techTitle'), items: tools },
        { title: t('ui.commerce'), items: commerce },
        { title: t('ui.ai'), items: ai },
      ].map((group) => (
        <div key={group.title} className="mt-12">
          <h3 className="hud-label mb-4 text-mute">{group.title}</h3>
          <ul className="flex flex-wrap gap-3">
            {group.items.map((item, index) => (
              <motion.li key={item} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} whileHover={{ y: -4 }} className="cut-sm bg-card px-5 py-2 text-sm font-semibold hover:bg-accent hover:text-paper">
                {item}
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}

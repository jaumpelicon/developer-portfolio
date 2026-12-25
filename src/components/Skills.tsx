import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { skillGroups, tools } from '../content'
import { Odometer } from '../motion/Odometer'
import { Reveal, Section } from './Section'

export function Skills() {
  const { t } = useTranslation()
  const categories = t('skills.categories', { returnObjects: true }) as { title: string }[]

  return (
    <Section id="skills" title={t('skills.title')} subtitle={t('skills.subtitle')}>
      <div className="grid gap-12 md:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <Reveal key={groupIndex} delay={groupIndex * 0.15}>
            <h3 className="mb-6 border-b border-rule pb-4 text-2xl font-bold">{categories[groupIndex].title}</h3>
            <ul className="space-y-6">
              {group.map(([name, level], index) => (
                <li key={name} className="group">
                  <div className="mb-2 flex justify-between gap-4">
                    <span className="transition-transform group-hover:translate-x-1">{name}</span>
                    <span className="font-mono text-sm text-mute">
                      <Odometer value={level} suffix="%" />
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-rule">
                    <motion.div
                      className="h-full origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
                      style={{ width: `${level}%` }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2 + index * 0.1, ease: [0.2, 0.7, 0.1, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-20 mb-6 text-2xl font-bold">{t('skills.techTitle')}</h3>
      <ul className="flex flex-wrap gap-3">
        {tools.map((tool, index) => (
          <motion.li key={tool} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} whileHover={{ y: -4 }} className="rounded-full border border-rule bg-card px-5 py-2 text-sm hover:border-accent">
            {tool}
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

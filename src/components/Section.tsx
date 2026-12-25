import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { sections } from '../content'
import { KineticText } from '../motion/KineticText'

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  const { t } = useTranslation()
  const round = sections.indexOf(id as (typeof sections)[number]) + 1

  return (
    <section id={id} className="border-t border-rule">
      <div className="mx-auto max-w-[1440px] px-4 py-24 sm:px-8 md:py-32 lg:px-12">
        <p className="hud-label mb-4 flex items-center gap-3 text-accent">
          <span className="cut-sm bg-accent px-3 py-1 text-paper">Round {round}</span>
          {t(`ui.kicker.${id}`)}
        </p>
        <KineticText key={title} as="h2" text={title} width={75} className="block text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] uppercase italic" />
        {subtitle && <p className="mt-5 max-w-[60ch] text-lg text-mute">{subtitle}</p>}
        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.1, 1] }}
    >
      {children}
    </motion.div>
  )
}

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { Check, Lock, Moon, Sun, Trophy, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { sections } from '../content'
import { achievements, celebrate, unlock, useUnlocked, type Achievement } from '../game/store'
import { setTheme, useTheme } from '../lib/theme'

function useActiveSection() {
  const [active, setActive] = useState<string>('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setActive((current) => (entry.isIntersecting ? entry.target.id : current === entry.target.id ? '' : current))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['home', ...sections].forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

export function Header() {
  const { t, i18n } = useTranslation()
  const theme = useTheme()
  const active = useActiveSection()
  const [hovered, setHovered] = useState('')
  const dot = hovered || active

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule/70 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
        <a href="#home" aria-label={t('ui.top')} className="font-mono text-[15px] font-semibold whitespace-nowrap">
          <span className="text-accent">&lt;</span>João Peliçon <span className="text-accent">/&gt;</span>
        </a>

        <nav className="hidden md:block">
          <ul className="flex gap-8 text-[15px] text-mute" onPointerLeave={() => setHovered('')}>
            {sections.map((id) => (
              <li key={id} className="relative">
                <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onPointerEnter={() => setHovered(id)} className={`hop transition-colors hover:text-ink ${active === id ? 'text-ink' : ''}`}>
                  <span className="sr-only">{t(`nav.${id}`)}</span>
                  {Array.from(t(`nav.${id}`)).map((letter, index) => (
                    <span key={index} aria-hidden style={{ '--i': index } as CSSProperties}>{letter}</span>
                  ))}
                </a>
                {dot === id && <motion.span layoutId="nav-dot" className="absolute -bottom-2.5 left-1/2 -ml-[3px] size-1.5 rounded-full bg-accent" />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Trophies />
          <button
            type="button"
            aria-label={t('ui.language')}
            title={t('ui.language')}
            onClick={() => {
              void i18n.changeLanguage(i18n.language === 'pt-BR' ? 'en-US' : 'pt-BR')
              unlock('polyglot')
            }}
            className="h-10 cursor-pointer rounded-full px-2 sm:px-3 font-mono text-sm hover:bg-card"
          >
            {i18n.language === 'pt-BR' ? 'PT' : 'EN'}
          </button>
          <button
            type="button"
            aria-label={t('ui.theme')}
            title={t('ui.theme')}
            onClick={() => {
              setTheme(theme === 'dark' ? 'light' : 'dark')
              unlock('daynight')
            }}
            className="grid size-9 cursor-pointer place-items-center sm:size-10 rounded-full hover:bg-card"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Trophies() {
  const { t } = useTranslation()
  const unlocked = useUnlocked()
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState<Achievement | null>(null)
  const seen = useRef(unlocked.length)
  const complete = unlocked.length === achievements.length

  useEffect(() => {
    if (unlocked.length <= seen.current) return
    seen.current = unlocked.length
    setToast(unlocked[unlocked.length - 1])
    if (unlocked.length === achievements.length) void celebrate(0.5, 0.4)
    const timer = window.setTimeout(() => setToast(null), 3500)
    return () => window.clearTimeout(timer)
  }, [unlocked])

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  return (
    <div className="relative">
      <button type="button" aria-expanded={open} aria-label={`${t('ui.trophies')}: ${unlocked.length}/${achievements.length}`} onClick={() => setOpen(!open)} className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-2 sm:px-3 font-mono text-sm hover:bg-card">
        <Trophy className={`size-4 ${complete ? 'text-accent' : ''}`} />
        {unlocked.length}/{achievements.length}
      </button>

      {open && (
        <div className="fixed inset-x-4 top-[4.5rem] rounded-2xl border border-rule bg-card p-5 shadow-2xl sm:absolute sm:inset-x-auto sm:top-12 sm:right-0 sm:w-80">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">{complete ? t('ui.gold') : t('ui.trophies')}</h2>
            <button type="button" aria-label="×" onClick={() => setOpen(false)} className="cursor-pointer text-mute hover:text-ink">
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-1 text-sm text-mute">{t('ui.hint', { count: achievements.length })}</p>
          <ul className="mt-4 grid gap-3">
            {achievements.map((id) => {
              const done = unlocked.includes(id)
              return (
                <li key={id} className="flex items-center gap-3">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full ${done ? 'bg-accent text-paper' : 'border border-rule text-mute'}`}>
                    {done ? <Check className="size-4" /> : <Lock className="size-3.5" />}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t(`ui.achievements.${id}.title`)}</span>
                    <span className="block text-xs text-mute">{t(`ui.achievements.${id}.hint`)}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* fora do header: o backdrop-filter dele prenderia o position: fixed */}
      {createPortal(<div role="status" className="pointer-events-none fixed right-4 bottom-4 z-50">
        {toast && (
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 rounded-2xl border border-accent bg-card px-5 py-3 shadow-2xl">
            <Trophy className="size-5 text-accent" />
            <span>
              <span className="block text-xs text-mute">{t('ui.unlocked')}</span>
              <span className="block font-semibold">{t(`ui.achievements.${toast}.title`)}</span>
            </span>
          </motion.div>
        )}
      </div>, document.body)}
    </div>
  )
}

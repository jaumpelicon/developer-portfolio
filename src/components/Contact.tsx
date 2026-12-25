import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { CheckCircle, Copy, Github, Linkedin, Mail, MapPin, Phone, Send, XCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { links } from '../content'
import { unlock } from '../game/store'
import { Magnetic } from '../motion/Magnetic'
import { Reveal, Section } from './Section'

const field = 'w-full rounded-xl border border-rule bg-paper px-4 py-3 transition-colors placeholder:text-mute/60 focus:border-accent disabled:opacity-50'

export function Contact() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [copied, setCopied] = useState(false)
  const sending = status === 'sending'

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: key } = import.meta.env
    if (!service || !template || !key) {
      console.error('Configuração do EmailJS não encontrada')
      return setStatus('failed')
    }
    setStatus('sending')
    try {
      await emailjs.send(service, template, { ...Object.fromEntries(new FormData(form)), to_email: links.email }, key)
      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Erro ao enviar email:', error)
      setStatus('failed')
    }
    window.setTimeout(() => setStatus('idle'), 5000)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
    } catch {
      window.location.href = `mailto:${links.email}`
      return
    }
    setCopied(true)
    unlock('contact')
    window.setTimeout(() => setCopied(false), 2500)
  }

  const input = (name: string, type = 'text') => (
    <label className="block text-sm">
      <span className="mb-2 block text-mute">{t(`contact.form.${name}`)}</span>
      <input name={name} type={type} required disabled={sending} placeholder={t(`contact.form.${name}Placeholder`)} className={field} />
    </label>
  )

  const info = [
    { icon: Mail, label: t('contact.form.email'), value: links.email, href: `mailto:${links.email}` },
    { icon: Phone, label: t('ui.phone'), value: links.phone, href: links.phoneHref },
    { icon: MapPin, label: t('ui.location'), value: links.location },
  ]

  return (
    <Section id="contact" title={t('contact.title')} subtitle={t('contact.subtitle')}>
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <form onSubmit={submit} className="space-y-5 rounded-2xl border border-rule bg-card p-6 sm:p-8">
            <h3 className="text-2xl font-bold">{t('contact.form.title')}</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              {input('firstName')}
              {input('lastName')}
            </div>
            {input('email', 'email')}
            {input('subject')}
            <label className="block text-sm">
              <span className="mb-2 block text-mute">{t('contact.form.message')}</span>
              <textarea name="message" rows={5} required disabled={sending} placeholder={t('contact.form.messagePlaceholder')} className={`${field} resize-none`} />
            </label>
            <button type="submit" disabled={sending} className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent font-semibold text-paper transition-transform hover:scale-[1.02] disabled:opacity-50">
              <Send className={`size-4 ${sending ? 'animate-pulse' : ''}`} />
              {sending ? t('ui.sending') : t('contact.form.button')}
            </button>
            <div role="status">
              {status === 'sent' && <p className="flex items-center gap-2 text-accent"><CheckCircle className="size-5" />{t('ui.sent')}</p>}
              {status === 'failed' && <p className="flex items-center gap-2 text-red-500"><XCircle className="size-5" />{t('ui.failed')}</p>}
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.15} className="space-y-8">
          <div>
            <h3 className="mb-4 text-2xl font-bold">{t('contact.connect.title')}</h3>
            <p className="leading-relaxed text-mute">{t('contact.connect.description')}</p>
          </div>

          <ul className="border-t border-rule">
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 border-b border-rule py-5">
                <Icon className="size-5 shrink-0 text-accent" />
                <div className="min-w-0">
                  <p className="text-sm text-mute">{label}</p>
                  {href ? <a href={href} className="text-lg font-semibold break-all hover:text-accent">{value}</a> : <p className="text-lg font-semibold">{value}</p>}
                </div>
              </li>
            ))}
          </ul>

          <Magnetic>
            <button type="button" onClick={() => void copy()} className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-rule px-6 font-semibold hover:border-accent">
              <Copy className="size-4" />
              <span aria-live="polite">{copied ? t('ui.copied') : t('ui.copy')}</span>
            </button>
          </Magnetic>

          <div>
            <h4 className="mb-4 font-semibold">{t('contact.connect.followMe')}</h4>
            <div className="flex gap-4">
              {[
                { icon: Github, href: links.github, label: 'GitHub' },
                { icon: Linkedin, href: links.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${links.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <Magnetic key={label} intensity={0.45}>
                  <a href={href} aria-label={label} target="_blank" rel="noreferrer" className="grid size-12 place-items-center rounded-full border border-rule bg-card hover:border-accent hover:text-accent">
                    <Icon className="size-5" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="mt-24 border-t border-rule pt-8 text-center text-mute">{t('contact.footer')}</footer>
    </Section>
  )
}

'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/i18n/LanguageContext'
import emailjs from '@emailjs/browser'
import SpotlightCard from '@/components/SpotlightCard'
import MagneticButton from '@/components/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

type EmailConfig = {
  serviceId: string
  templateId: string
  publicKey: string
}

type ContactProps = {
  emailConfig?: EmailConfig
}

export default function Contact({ emailConfig }: ContactProps) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const sectionRef = useRef<HTMLElement>(null)

  const serviceId = emailConfig?.serviceId || process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || ''
  const templateId = emailConfig?.templateId || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ''
  const publicKey = emailConfig?.publicKey || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''

  useEffect(() => {
    if (publicKey) {
      emailjs.init({ publicKey })
    }
  }, [publicKey])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 22, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setStatus('loading')

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS configuration is missing')
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Vinícius',
        },
        { publicKey }
      )

      setStatus('success')
      setFormData({ name: '', email: '', message: '' })

      setTimeout(() => {
        setStatus('idle')
      }, 5000)
    } catch (error) {
      console.error('Error sending email:', error)
      setStatus('error')

      setTimeout(() => {
        setStatus('idle')
      }, 5000)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section ref={sectionRef} id="contact" className="scroll-mt-20 py-24 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <p className="contact-reveal font-mono text-xs tracking-wider text-[#7E86F5]">
          {t('contact.eyebrow')}
        </p>
        <h2 className="contact-reveal mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-[-0.03em] text-[#FEFCFF] sm:text-4xl">
          {t('contact.title')}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Direct channels */}
          <div className="contact-reveal lg:col-span-5 space-y-6">
            <p className="text-base leading-relaxed text-[#a9a6b8]">
              {t('contact.description')}
            </p>

            <div className="space-y-3">
              <a
                href="mailto:vinilimab@gmail.com"
                className="flex items-center justify-between rounded-xl border border-[#FEFCFF]/[0.08] bg-[#09080e] px-4 py-3.5 text-sm text-[#FEFCFF] transition-all hover:border-[#272D77] hover:bg-[#100f19]"
              >
                <span className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-[#7E86F5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="font-mono text-xs sm:text-sm">vinilimab@gmail.com</span>
                </span>
                <span className="text-[#706d80]">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/vin%C3%ADcius-de-lima-barbosa-18b74a210/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#FEFCFF]/[0.08] bg-[#09080e] px-4 py-3.5 text-sm text-[#FEFCFF] transition-all hover:border-[#272D77] hover:bg-[#100f19]"
              >
                <span className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-[#7E86F5]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn</span>
                </span>
                <span className="text-[#706d80]">↗</span>
              </a>

              <a
                href="https://github.com/n0way02"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#FEFCFF]/[0.08] bg-[#09080e] px-4 py-3.5 text-sm text-[#FEFCFF] transition-all hover:border-[#272D77] hover:bg-[#100f19]"
              >
                <span className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-[#7E86F5]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span>GitHub (@n0way02)</span>
                </span>
                <span className="text-[#706d80]">↗</span>
              </a>
            </div>
          </div>

          {/* Contact form */}
          <SpotlightCard className="contact-reveal lg:col-span-7 rounded-2xl border border-[#FEFCFF]/[0.09] bg-[#09080e]/75 backdrop-blur-md p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-mono text-xs text-[#a9a6b8]"
                >
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('contact.namePlaceholder')}
                  required
                  disabled={status === 'loading'}
                  className="w-full rounded-lg border border-[#FEFCFF]/12 bg-[#020003] px-3.5 py-2.5 text-sm text-[#FEFCFF] placeholder:text-[#706d80] transition-colors focus:border-[#7E86F5] focus:outline-none focus:ring-2 focus:ring-[#272D77]/60 disabled:opacity-50"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-mono text-xs text-[#a9a6b8]"
                >
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('contact.emailPlaceholder')}
                  required
                  disabled={status === 'loading'}
                  className="w-full rounded-lg border border-[#FEFCFF]/12 bg-[#020003] px-3.5 py-2.5 text-sm text-[#FEFCFF] placeholder:text-[#706d80] transition-colors focus:border-[#7E86F5] focus:outline-none focus:ring-2 focus:ring-[#272D77]/60 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-xs text-[#a9a6b8]"
              >
                {t('contact.message')}
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t('contact.messagePlaceholder')}
                required
                disabled={status === 'loading'}
                rows={4}
                className="w-full resize-none rounded-lg border border-[#FEFCFF]/12 bg-[#020003] px-3.5 py-2.5 text-sm text-[#FEFCFF] placeholder:text-[#706d80] transition-colors focus:border-[#7E86F5] focus:outline-none focus:ring-2 focus:ring-[#272D77]/60 disabled:opacity-50"
              />
            </div>

            {status === 'success' && (
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">
                {t('contact.success')}
              </div>
            )}

            {status === 'error' && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                {t('contact.error')}
              </div>
            )}

            <MagneticButton className="w-full" strength={0.08}>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full rounded-lg border border-[#4E56B8]/60 bg-[#272D77] px-5 py-3 text-sm font-medium text-[#FEFCFF] shadow-[0_0_26px_-6px_rgba(126,134,245,0.45),0_1px_0_0_rgba(254,252,255,0.16)_inset] transition-all hover:bg-[#343C9A] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
              >
                {status === 'loading' ? t('contact.sending') : t('contact.send')}
              </button>
            </MagneticButton>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/i18n/LanguageContext'
import HeroWebGL from '@/components/HeroWebGL'
import MagneticButton from '@/components/MagneticButton'
import SpotlightCard from '@/components/SpotlightCard'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.from('.hero-badge', { y: 18, opacity: 0, duration: 0.7 })
        .from('.hero-line', { yPercent: 115, duration: 0.95, stagger: 0.1 }, '-=0.45')
        .from('.hero-fade', { y: 20, opacity: 0, duration: 0.75, stagger: 0.08 }, '-=0.55')
        .from('.hero-card', { y: 30, opacity: 0, scale: 0.96, duration: 0.9 }, '-=0.7')

      // Subtle parallax on scroll
      gsap.to('.hero-card', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-scroll-cue', {
        opacity: 0,
        y: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '25% top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-[#FEFCFF]/[0.08]"
    >
      {/* Interactive Three.js WebGL shader wave + particle field */}
      <HeroWebGL />

      {/* Bottom fade so WebGL melts seamlessly into #020003 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#020003] via-[#020003]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 z-[1] h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#272D77]/30 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-24 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column: Monumental typography & magnetic CTAs */}
          <div className="lg:col-span-7">
            <div className="hero-badge mb-6 inline-flex items-center gap-2 rounded-full border border-[#272D77]/80 bg-[#09080e]/80 px-3.5 py-1.5 font-mono text-xs text-[#FEFCFF]/90 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t('hero.status')}
            </div>

            <h1 className="font-[family-name:var(--font-jakarta)] text-5xl font-bold tracking-[-0.04em] text-[#FEFCFF] sm:text-6xl lg:text-[4.25rem] leading-[1.04]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block text-[#a9a6b8] text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em]">
                  {t('hero.greeting')}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block bg-gradient-to-b from-[#FEFCFF] via-[#FEFCFF] to-[#989ec9] bg-clip-text text-transparent">
                  Vinícius Lima
                </span>
              </span>
            </h1>

            <p className="hero-fade mt-4 text-lg font-medium text-[#7E86F5] sm:text-xl">
              {t('hero.role')}
            </p>

            <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-[#a9a6b8]">
              {t('hero.summary')}
            </p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#4E56B8]/60 bg-[#272D77] px-6 py-3 text-sm font-medium text-[#FEFCFF] shadow-[0_0_30px_-6px_rgba(126,134,245,0.55),0_1px_0_0_rgba(254,252,255,0.2)_inset] transition-all hover:bg-[#343C9A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
                >
                  {t('hero.viewProjects')}
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FEFCFF]/15 bg-[#09080e]/75 px-6 py-3 text-sm font-medium text-[#FEFCFF] backdrop-blur-md transition-all hover:border-[#7E86F5]/60 hover:bg-[#100f19] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
                >
                  {t('hero.contact')}
                </a>
              </MagneticButton>
            </div>

            {/* Social quick links */}
            <div className="hero-fade mt-8 flex items-center gap-5 text-sm text-[#a9a6b8]">
              <a
                href="https://github.com/n0way02"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FEFCFF]"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <span className="text-[#272D77]">/</span>
              <a
                href="https://www.linkedin.com/in/vin%C3%ADcius-de-lima-barbosa-18b74a210/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FEFCFF]"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                LinkedIn
              </a>
              <span className="text-[#272D77]">/</span>
              <a
                href="https://n0wayplugins.discloud.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FEFCFF]"
              >
                FFXIV Plugins ↗
              </a>
            </div>
          </div>

          {/* Right column: Glassmorphic spotlight profile card */}
          <div className="hero-card lg:col-span-5">
            <SpotlightCard className="mx-auto max-w-sm rounded-2xl border border-[#272D77]/70 bg-[#09080e]/80 p-5 backdrop-blur-xl shadow-[0_24px_70px_-20px_rgba(39,45,119,0.55)]">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#7E86F5]/40">
                  <Image
                    src="https://avatars.githubusercontent.com/u/159471546?v=4"
                    alt="Vinícius Lima"
                    fill
                    priority
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-jakarta)] text-base font-semibold text-[#FEFCFF] truncate">
                    Vinícius Lima
                  </p>
                  <p className="font-mono text-xs text-[#a9a6b8]">@n0way02</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#a9a6b8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7E86F5]" />
                    Backend &amp; Full-Stack
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 border-y border-[#FEFCFF]/[0.08] py-4 text-center">
                <div>
                  <p className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#FEFCFF]">
                    31+
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#706d80]">
                    {t('hero.metrics.repos')}
                  </p>
                </div>
                <div className="border-x border-[#FEFCFF]/[0.08]">
                  <p className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#FEFCFF]">
                    460+
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#706d80]">
                    {t('hero.metrics.contributions')}
                  </p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#FEFCFF]">
                    36
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#706d80]">
                    {t('hero.metrics.certs')}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#272D77]/60 bg-[#020003]/85 px-3.5 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#706d80]">
                  {t('hero.focusLabel')}
                </p>
                <p className="mt-1 font-mono text-xs text-[#FEFCFF]">
                  {t('hero.focusValue')}
                </p>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <div
        aria-hidden="true"
        className="hero-scroll-cue pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#706d80]">
          Scroll
        </span>
        <div className="h-8 w-[1px] overflow-hidden bg-[#FEFCFF]/10">
          <div className="animate-scroll-drop h-4 w-full bg-gradient-to-b from-transparent via-[#7E86F5] to-transparent" />
        </div>
      </div>
    </section>
  )
}

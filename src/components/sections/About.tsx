'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/i18n/LanguageContext'
import SpotlightCard from '@/components/SpotlightCard'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    key: 'backend',
    items: [
      { name: 'C# / .NET', dot: '#239120' },
      { name: 'Go', dot: '#00ADD8' },
      { name: 'Python', dot: '#3776AB' },
      { name: 'Java', dot: '#ED8B00' },
      { name: 'SQL & Modeling', dot: '#7E86F5' },
    ],
  },
  {
    key: 'frontend',
    items: [
      { name: 'React', dot: '#61DAFB' },
      { name: 'Next.js', dot: '#FEFCFF' },
      { name: 'TypeScript', dot: '#3178C6' },
      { name: 'JavaScript', dot: '#F7DF1E' },
      { name: 'Tailwind CSS', dot: '#38BDF8' },
    ],
  },
  {
    key: 'ecosystem',
    items: [
      { name: 'Dalamud / ImGui', dot: '#7E86F5' },
      { name: 'Discord Bots', dot: '#5865F2' },
      { name: 'Lua Scripting', dot: '#5B65D6' },
      { name: 'REST APIs', dot: '#34d399' },
      { name: 'Git & GitHub Actions', dot: '#F05032' },
    ],
  },
] as const

export default function About() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-20 border-b border-[#FEFCFF]/[0.08] py-24 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="about-reveal font-mono text-xs tracking-wider text-[#7E86F5]">
          {t('about.eyebrow')}
        </p>
        <h2 className="about-reveal mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-[-0.03em] text-[#FEFCFF] sm:text-4xl">
          {t('about.title')}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="about-reveal space-y-4 text-base leading-relaxed text-[#a9a6b8] lg:col-span-5">
            <p>{t('about.description1')}</p>
            <p>{t('about.description2')}</p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="about-reveal mb-4 font-mono text-xs uppercase tracking-wider text-[#706d80]">
              {t('about.skillsTitle')}
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {skillGroups.map((group) => (
                <SpotlightCard
                  key={group.key}
                  className="about-reveal rounded-xl border border-[#FEFCFF]/[0.09] bg-[#09080e]/75 backdrop-blur-md p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#272D77]"
                >
                  <h4 className="font-[family-name:var(--font-jakarta)] text-sm font-semibold text-[#FEFCFF]">
                    {t(`about.categories.${group.key}`)}
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center gap-2.5 text-sm text-[#a9a6b8]"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: item.dot }}
                        />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useLanguage } from '@/i18n/LanguageContext'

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

  return (
    <section id="about" className="scroll-mt-20 border-b border-[#FEFCFF]/[0.08] py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-mono text-xs tracking-wider text-[#7E86F5]">
          {t('about.eyebrow')}
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-[-0.02em] text-[#FEFCFF] sm:text-4xl">
          {t('about.title')}
        </h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-[#a9a6b8] lg:col-span-5">
            <p>{t('about.description1')}</p>
            <p>{t('about.description2')}</p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-[#706d80]">
              {t('about.skillsTitle')}
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.key}
                  className="rounded-xl border border-[#FEFCFF]/[0.08] bg-[#09080e] p-5 transition-colors hover:border-[#272D77]"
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/i18n/LanguageContext'
import SpotlightCard from '@/components/SpotlightCard'

gsap.registerPlugin(ScrollTrigger)

type Category = 'all' | 'plugins' | 'bots' | 'web'

type Project = {
  title: string
  category: Exclude<Category, 'all'>
  featured?: boolean
  primaryLang: string
  langColor: string
  stars?: number
  description: {
    en: string
    pt: string
  }
  technologies: string[]
  demo?: string
  github: string
}

const projects: Project[] = [
  {
    title: 'FateFrenzy',
    category: 'plugins',
    featured: true,
    primaryLang: 'C#',
    langColor: '#239120',
    stars: 4,
    description: {
      en: 'All-in-one FFXIV Dalamud automation plugin for FATE grinding. Handles teleporting, pathing, combat, world rotation, auto-repair, food buffs, and bicolor gemstone trading.',
      pt: 'Plugin completo em C# (Dalamud) para automação de FATEs no FFXIV. Gerencia teleporte, movimentação, combate, rotação de mundos, auto-reparo, buffs e troca de gemas.',
    },
    technologies: ['C#', '.NET', 'Dalamud', 'ImGui'],
    demo: 'https://n0wayplugins.discloud.app/',
    github: 'https://github.com/n0way02/FateFrenzy',
  },
  {
    title: 'FriendListFrenzy',
    category: 'plugins',
    featured: true,
    primaryLang: 'C#',
    langColor: '#239120',
    description: {
      en: 'Modern FFXIV Dalamud Friend List manager with instant search, custom groups, nicknames, color tags, notes, Last Seen tracking, protected favorites, and safe bulk removal.',
      pt: 'Gerenciador moderno de lista de amigos para FFXIV (Dalamud) com busca instantânea, grupos personalizados, apelidos, tags coloridas, notas, histórico e remoção em lote segura.',
    },
    technologies: ['C#', '.NET', 'Dalamud', 'ImGui'],
    demo: 'https://n0wayplugins.discloud.app/',
    github: 'https://github.com/n0way02/FriendListFrenzy',
  },
  {
    title: 'SubFrenzy',
    category: 'plugins',
    featured: true,
    primaryLang: 'C#',
    langColor: '#239120',
    description: {
      en: 'Automatic FFXIV Dalamud plugin that tracks Submarine Gil & Salvaged Accessories by day, month, year, and character, built to integrate with AutoRetainer Multi-Mode.',
      pt: 'Plugin Dalamud automático que rastreia ganhos de Gil e acessórios de submarinos por dia, mês, ano e personagem, integrado ao AutoRetainer Multi-Mode.',
    },
    technologies: ['C#', '.NET', 'Dalamud', 'Analytics'],
    demo: 'https://n0wayplugins.discloud.app/',
    github: 'https://github.com/n0way02/SubFrenzy',
  },
  {
    title: 'FFXIV Complete Discord Bot',
    category: 'bots',
    featured: true,
    primaryLang: 'Python',
    langColor: '#3776AB',
    stars: 3,
    description: {
      en: 'Community engagement Discord bot featuring Lodestone character verification, leveling, virtual currency (OwO Coins), mining, auto-roulette, daily quests, and leaderboards.',
      pt: 'Bot completo para comunidades no Discord com verificação via Lodestone, sistema de níveis, moeda virtual, mineração, roleta, missões diárias e rankings.',
    },
    technologies: ['Python', 'Discord API', 'Lodestone'],
    github: 'https://github.com/n0way02/ffxiv_discord_bot',
  },
  {
    title: 'FFXIV Store',
    category: 'web',
    featured: true,
    primaryLang: 'JavaScript',
    langColor: '#F7DF1E',
    stars: 2,
    description: {
      en: 'Full-stack sales platform for Final Fantasy XIV services combining a modern React storefront with a Discord bot for order tracking, product management, and notifications.',
      pt: 'Plataforma completa de vendas para serviços de FFXIV, unindo um storefront em React com um bot no Discord para gestão de produtos, pedidos e notificações automáticas.',
    },
    technologies: ['React', 'Python', 'Discord Bot', 'Full-Stack'],
    demo: 'https://site-vendas-ffxiv-git-master-vinicius-projects-75ca492b.vercel.app/',
    github: 'https://github.com/n0way02/ffxivstore',
  },
  {
    title: 'FF Logs Discord Bot',
    category: 'bots',
    featured: true,
    primaryLang: 'Go',
    langColor: '#00ADD8',
    stars: 2,
    description: {
      en: 'High-performance Discord bot written in Go that queries player performance metrics from the FF Logs API and renders formatted embeds in configured channels.',
      pt: 'Bot de alta performance em Go que consulta métricas de jogadores na API do FF Logs e exibe os resultados em embeds formatados no Discord.',
    },
    technologies: ['Go', 'REST API', 'Discord'],
    github: 'https://github.com/n0way02/fflogs-bot',
  },
  {
    title: 'OwO-PF',
    category: 'bots',
    primaryLang: 'Go',
    langColor: '#00ADD8',
    description: {
      en: 'Discord bot written in Go that scrapes live FFXIV Party Finder raid listings and publishes structured alerts to configured Discord channels.',
      pt: 'Bot em Go que coleta listagens de raids do Party Finder do FFXIV em tempo real e envia alertas estruturados para canais configurados no Discord.',
    },
    technologies: ['Go', 'Scraping', 'Discord'],
    github: 'https://github.com/n0way02/OwO-PF',
  },
  {
    title: 'SND Fate Farming',
    category: 'bots',
    primaryLang: 'Lua',
    langColor: '#4f46e5',
    stars: 2,
    description: {
      en: 'Advanced multi-zone Lua automation script cycling through Dawntrail zones with voucher exchange, retainer processing, equipment repair, and instance switching.',
      pt: 'Script avançado em Lua com suporte multi-zona, troca automática de vouchers, gerenciamento de retainers, reparo de equipamentos e troca de instâncias.',
    },
    technologies: ['Lua', 'Automation', 'Scripting'],
    github: 'https://github.com/n0way02/snd-fate-farming',
  },
  {
    title: 'EorzeaHeart',
    category: 'plugins',
    primaryLang: 'C#',
    langColor: '#239120',
    stars: 1,
    description: {
      en: 'Social FFXIV Dalamud plugin inspired by matchmaking apps, allowing players to create in-game character profiles and discover other players.',
      pt: 'Plugin social para FFXIV (Dalamud) inspirado em apps de matchmaking, permitindo criar perfis de personagens dentro do jogo e descobrir outros jogadores.',
    },
    technologies: ['C#', '.NET', 'Dalamud'],
    github: 'https://github.com/n0way02/EorzeaHeart',
  },
  {
    title: 'Controle Buffet',
    category: 'web',
    primaryLang: 'JavaScript',
    langColor: '#F7DF1E',
    description: {
      en: 'Web dashboard built for managing buffet equipment rentals, inventory control, and event scheduling.',
      pt: 'Dashboard web desenvolvido para gerenciamento de locação de equipamentos de buffet, controle de estoque e agenda de eventos.',
    },
    technologies: ['JavaScript', 'React', 'Dashboard'],
    github: 'https://github.com/n0way02/controle-buffet',
  },
  {
    title: 'Website Monitor',
    category: 'bots',
    primaryLang: 'Go',
    langColor: '#00ADD8',
    stars: 1,
    description: {
      en: 'Lightweight CLI website availability monitor written in Go that periodically checks HTTP endpoints and logs uptime status.',
      pt: 'Monitor CLI leve desenvolvido em Go que verifica periodicamente a disponibilidade de sites via HTTP e registra logs de status.',
    },
    technologies: ['Go', 'HTTP', 'CLI'],
    github: 'https://github.com/n0way02/monitorador-sites',
  },
]

const filterKeys: Category[] = ['all', 'plugins', 'bots', 'web']

export default function Projects() {
  const { language, t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [showAll, setShowAll] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const hasMountedRef = useRef(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.projects-header',
          { y: 20, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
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
    }

    // Smooth micro-reveal when switching category or expanding
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card-item',
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [activeCategory, showAll])

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  const displayedProjects =
    activeCategory === 'all' && !showAll ? filtered.slice(0, 6) : filtered

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="scroll-mt-20 border-b border-[#FEFCFF]/[0.08] py-24 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="projects-header flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#7E86F5]">
              {t('projects.eyebrow')}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-[-0.03em] text-[#FEFCFF] sm:text-4xl">
              {t('projects.title')}
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#a9a6b8]">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filterKeys.map((key) => {
              const active = activeCategory === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(key)
                    setShowAll(false)
                  }}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5] ${
                    active
                      ? 'border-[#4E56B8]/70 bg-[#272D77] text-[#FEFCFF] shadow-[0_0_20px_-6px_rgba(126,134,245,0.5)]'
                      : 'border-[#FEFCFF]/[0.08] bg-[#09080e] text-[#a9a6b8] hover:border-[#272D77] hover:text-[#FEFCFF]'
                  }`}
                >
                  {t(`projects.filters.${key}`)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="projects-grid mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, idx) => (
            <SpotlightCard
              key={project.title}
              as="article"
              className="project-card-item group flex flex-col justify-between rounded-2xl border border-[#FEFCFF]/[0.09] bg-[#09080e]/75 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4E56B8]/70 hover:shadow-[0_20px_50px_-20px_rgba(39,45,119,0.5)]"
            >
              <div>
                {/* Top metadata row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#a9a6b8]">
                    <span className="text-[10px] text-[#706d80]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: project.langColor }}
                    />
                    <span>{project.primaryLang}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.stars && project.stars > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#a9a6b8]">
                        <svg className="h-3.5 w-3.5 text-amber-400/90" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {project.stars}
                      </span>
                    )}
                    {project.featured && (
                      <span className="rounded-md border border-[#4E56B8]/50 bg-[#272D77]/45 px-2 py-0.5 font-mono text-[10px] font-medium text-[#FEFCFF]">
                        {t('projects.featured')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & description */}
                <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#FEFCFF] transition-colors group-hover:text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#a9a6b8]">
                  {project.description[language]}
                </p>
              </div>

              <div className="mt-6">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#FEFCFF]/[0.07] bg-[#020003]/90 px-2 py-0.5 font-mono text-[11px] text-[#a9a6b8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center gap-2.5 border-t border-[#FEFCFF]/[0.07] pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#FEFCFF]/12 bg-[#020003] px-3 py-2 text-xs font-medium text-[#FEFCFF] transition-colors hover:border-[#7E86F5]/50 hover:bg-[#272D77]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
                  >
                    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    {t('projects.sourceCode')}
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#4E56B8]/40 bg-[#272D77] px-3 py-2 text-xs font-medium text-[#FEFCFF] transition-colors hover:bg-[#343C9A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
                    >
                      {t('projects.liveDemo')}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {activeCategory === 'all' && projects.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#FEFCFF]/14 bg-[#09080e] px-5 py-2.5 text-sm font-medium text-[#FEFCFF] transition-all hover:border-[#7E86F5]/50 hover:bg-[#100f19] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
            >
              {showAll ? t('projects.showLess') : `${t('projects.showMore')} (${projects.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

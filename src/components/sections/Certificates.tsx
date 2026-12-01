'use client'

import { useState } from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

type Track = 'All' | 'Data & SQL' | 'Java' | 'Go' | 'Python' | 'React & JS' | 'HTML & CSS'

type Certificate = {
  title: string
  institution: string
  date: string
  track: Exclude<Track, 'All'>
  link: string
}

const certificates: Certificate[] = [
  {
    title: 'Performing queries with SQL: Joins, Views and transactions',
    institution: 'Alura',
    date: 'May 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/realizando-consultas-sql-joins-views-transacoes/certificate?lang=en',
  },
  {
    title: 'SQLite Online: running SQL queries',
    institution: 'Alura',
    date: 'May 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/sqlite-online-executando-consultas-sql/certificate?lang=en',
  },
  {
    title: 'SQLite online: getting to know SQL statements',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/sqlite-online-conhecendo-instrucoes-sql/certificate?lang=en',
  },
  {
    title: 'Data Modeling',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/degree-modelagem-dados-800115/certificate?lang=en',
  },
  {
    title: 'Data modeling: building the physical model',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/modelagem-dados-construindo-modelo-fisico/certificate?lang=en',
  },
  {
    title: 'Data Modeling: applying normalization',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/modelagem-dados-aplicando-normalizacao/certificate?lang=en',
  },
  {
    title: 'Data Modeling: developing the logical model',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/modelagem-dados-desenvolvendo-modelo-logico/certificate?lang=en',
  },
  {
    title: 'Data modeling: identifying entities, attributes, relationships',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Data & SQL',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/modelagem-dados-entidades-atributos-relacionamentos/certificate?lang=en',
  },
  {
    title: 'Learn Java with Object Oriented Programming',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Java',
    link: 'https://cursos.alura.com.br/user/vinilimab/degree-java-568827/certificate?lang=en',
  },
  {
    title: 'Java: consuming API, writing files and handling errors',
    institution: 'Alura',
    date: 'April 2025',
    track: 'Java',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/java-consumindo-api-gravando-arquivos-lidando-erros/certificate?lang=en',
  },
  {
    title: 'Java: working with lists and collections of data',
    institution: 'Alura',
    date: 'March 2025',
    track: 'Java',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/java-listas-colecoes-dados/certificate?lang=en',
  },
  {
    title: 'Java: applying Object Orientation',
    institution: 'Alura',
    date: 'March 2025',
    track: 'Java',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/java-aplicando-orientacao-objetos/certificate?lang=en',
  },
  {
    title: 'Java: creating your first application',
    institution: 'Alura',
    date: 'March 2025',
    track: 'Java',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/java-criando-primeira-aplicacao/certificate?lang=en',
  },
  {
    title: 'Go: Object Oriented',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Go',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/go-lang-oo/certificate?lang=en',
  },
  {
    title: 'HTTP: understanding the web under the hood',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Go',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/http-entendendo-web-por-baixo-dos-panos/certificate?lang=en',
  },
  {
    title: 'Go: the programming language of Google',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Go',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/golang/certificate?lang=en',
  },
  {
    title: 'Learn to program in Python with Object Orientation',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Python',
    link: 'https://cursos.alura.com.br/user/vinilimab/degree-linguagem-python-698571/certificate?lang=en',
  },
  {
    title: 'Python: advancing Object Orientation and consuming API',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Python',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/python-avance-orientacao-objetos-consuma-api/certificate?lang=en',
  },
  {
    title: 'Python: applying Object Orientation',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Python',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/python-aplicando-orientacao-objetos/certificate?lang=en',
  },
  {
    title: 'Python: creating your first application',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Python',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/python-crie-sua-primeira-aplicacao/certificate?lang=en',
  },
  {
    title: 'Starting in Programming: career and first steps',
    institution: 'Alura',
    date: 'February 2025',
    track: 'Python',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/comecando-programacao-carreira-primeiros-passos/certificate?lang=en',
  },
  {
    title: 'Programming logic: practicing with challenges',
    institution: 'Alura',
    date: 'February 2025',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/logica-programacao-praticando-desafios/certificate?lang=en',
  },
  {
    title: 'JavaScript: Programming Object Oriented',
    institution: 'Alura',
    date: 'December 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/javascritpt-orientacao-objetos/certificate?lang=en',
  },
  {
    title: 'JavaScript: Exploring the Language',
    institution: 'Alura',
    date: 'November 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/javascript-introducao/certificate?lang=en',
  },
  {
    title: 'Git and GitHub: sharing and collaborating on projects',
    institution: 'Alura',
    date: 'October 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/git-github-compartilhando-colaborando-projetos/certificate?lang=en',
  },
  {
    title: 'Programming logic: explore functions and lists',
    institution: 'Alura',
    date: 'October 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/logica-programacao-funcoes-listas/certificate?lang=en',
  },
  {
    title: 'React: developing in React Router with JavaScript',
    institution: 'Alura',
    date: 'October 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/React-desenvolvendo-react-router-javaScript/certificate?lang=en',
  },
  {
    title: 'React: how components work',
    institution: 'Alura',
    date: 'August 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/react-componentes-funcionam/certificate?lang=en',
  },
  {
    title: 'React: start your full stack project',
    institution: 'Alura',
    date: 'June 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/react-crie-primeira-pagina-web/certificate?lang=en',
  },
  {
    title: 'Programming logic: dive into programming with JavaScript',
    institution: 'Alura',
    date: 'June 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/logica-programacao-mergulhe-programacao-javascript/certificate?lang=en',
  },
  {
    title: 'HTML and CSS: mobile-first responsiveness',
    institution: 'Alura',
    date: 'May 2024',
    track: 'HTML & CSS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/html-css-responsividade-mobile-first/certificate?lang=en',
  },
  {
    title: 'HTML and CSS: Practicing HTML/CSS',
    institution: 'Alura',
    date: 'April 2024',
    track: 'HTML & CSS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/html-css-praticando-html-css/certificate?lang=en',
  },
  {
    title: 'HTML and CSS: working with responsiveness and publishing projects',
    institution: 'Alura',
    date: 'April 2024',
    track: 'HTML & CSS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/html-css-responsividade-publicacao-projetos/certificate?lang=en',
  },
  {
    title: 'JavaScript: manipulating elements in the DOM',
    institution: 'Alura',
    date: 'March 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/javascript-manipulando-elementos-dom/certificate?lang=en',
  },
  {
    title: 'HTML and CSS: header, footer and CSS variables',
    institution: 'Alura',
    date: 'March 2024',
    track: 'HTML & CSS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/html-css-cabecalho-footer-variaveis-css/certificate?lang=en',
  },
  {
    title: 'HTML and CSS: Classes, positioning and Flexbox',
    institution: 'Alura',
    date: 'February 2024',
    track: 'HTML & CSS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/html-css-classes-posicionamento-flexbox/certificate?lang=en',
  },
  {
    title: 'JavaScript for the Web: Create Dynamic Pages',
    institution: 'Alura',
    date: 'February 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/javascript-web-paginas-dinamicas/certificate?lang=en',
  },
  {
    title: 'HTML and CSS: development environments, file structure and tags',
    institution: 'Alura',
    date: 'February 2024',
    track: 'HTML & CSS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/html-css-ambiente-arquivos-tags/certificate?lang=en',
  },
  {
    title: 'React: Developing with JavaScript',
    institution: 'Alura',
    date: 'February 2024',
    track: 'React & JS',
    link: 'https://cursos.alura.com.br/user/vinilimab/course/react-desenvolvendo-javascript/certificate?lang=en',
  },
]

const tracks: Track[] = ['All', 'Data & SQL', 'Java', 'Go', 'Python', 'React & JS', 'HTML & CSS']

export default function Certificates() {
  const { t } = useLanguage()
  const [selectedTrack, setSelectedTrack] = useState<Track>('All')
  const [showAll, setShowAll] = useState(false)

  const filtered =
    selectedTrack === 'All'
      ? certificates
      : certificates.filter((c) => c.track === selectedTrack)

  const visibleCertificates =
    selectedTrack === 'All' && !showAll ? filtered.slice(0, 6) : filtered

  return (
    <section id="certificates" className="scroll-mt-20 border-b border-white/[0.08] py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-blue-400">
              {t('certificates.eyebrow')}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-[-0.02em] text-zinc-50 sm:text-4xl">
              {t('certificates.title')}
            </h2>
            <p className="mt-3 max-w-xl text-base text-zinc-400">
              {t('certificates.subtitle')}
            </p>
          </div>

          <p className="font-mono text-xs text-zinc-500">
            {certificates.length} {t('certificates.countLabel')}
          </p>
        </div>

        {/* Track filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {tracks.map((track) => {
            const active = selectedTrack === track
            const count =
              track === 'All'
                ? certificates.length
                : certificates.filter((c) => c.track === track).length

            return (
              <button
                key={track}
                type="button"
                onClick={() => {
                  setSelectedTrack(track)
                  setShowAll(false)
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'border-blue-500/50 bg-blue-500/15 text-blue-300'
                    : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/15 hover:text-zinc-200'
                }`}
              >
                <span>{track === 'All' ? t('certificates.allTracks') : track}</span>
                <span className="text-[10px] opacity-60">{count}</span>
              </button>
            )
          })}
        </div>

        {/* Compact high-legibility rows */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] divide-y divide-white/[0.06]">
          {visibleCertificates.map((cert, index) => (
            <div
              key={`${cert.title}-${index}`}
              className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                    {cert.track}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {cert.institution} · {cert.date}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-medium text-zinc-100 sm:text-base">
                  {cert.title}
                </h3>
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-blue-500/40 hover:text-blue-300 sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {t('certificates.viewCertificate')}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>

        {selectedTrack === 'All' && filtered.length > 6 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-white/25 hover:bg-white/[0.06] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {showAll
                ? t('certificates.showLess')
                : `${t('certificates.showMore')} (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

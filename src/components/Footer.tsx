'use client'

import { useLanguage } from '@/i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="font-mono text-zinc-300">Vinícius Lima</span>
          <span>·</span>
          <span>{t('footer.rights')}</span>
        </div>

        <div className="flex items-center gap-5 text-xs text-zinc-400">
          <a
            href="https://github.com/n0way02"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vin%C3%ADcius-de-lima-barbosa-18b74a210/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <a
            href="https://n0wayplugins.discloud.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-100"
          >
            FFXIV Plugins
          </a>
          <a
            href="#"
            className="font-mono text-zinc-500 transition-colors hover:text-zinc-200"
          >
            ↑ {t('footer.backToTop')}
          </a>
        </div>
      </div>
    </footer>
  )
}

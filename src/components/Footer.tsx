'use client'

import { useLanguage } from '@/i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-[#FEFCFF]/[0.08] bg-[#020003]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-xs text-[#706d80]">
          <span className="font-mono text-[#FEFCFF]">Vinícius Lima</span>
          <span>·</span>
          <span>{t('footer.rights')}</span>
        </div>

        <div className="flex items-center gap-5 text-xs text-[#a9a6b8]">
          <a
            href="https://github.com/n0way02"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#FEFCFF]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vin%C3%ADcius-de-lima-barbosa-18b74a210/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#FEFCFF]"
          >
            LinkedIn
          </a>
          <a
            href="https://n0wayplugins.discloud.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#FEFCFF]"
          >
            FFXIV Plugins
          </a>
          <a
            href="#"
            className="font-mono text-[#7E86F5] transition-colors hover:text-[#FEFCFF]"
          >
            ↑ {t('footer.backToTop')}
          </a>
        </div>
      </div>
    </footer>
  )
}

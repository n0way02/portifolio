'use client'

import { useLanguage } from '@/i18n/LanguageContext'

export default function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5 font-mono text-xs"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
          language === 'en'
            ? 'bg-white/12 text-white font-medium'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('pt')}
        aria-pressed={language === 'pt'}
        className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
          language === 'pt'
            ? 'bg-white/12 text-white font-medium'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        PT
      </button>
    </div>
  )
}

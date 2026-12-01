'use client'

import { useLanguage } from '@/i18n/LanguageContext'

export default function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-lg border border-[#FEFCFF]/10 bg-[#09080e] p-0.5 font-mono text-xs"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5] ${
          language === 'en'
            ? 'bg-[#272D77] text-[#FEFCFF] font-medium'
            : 'text-[#a9a6b8] hover:text-[#FEFCFF]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('pt')}
        aria-pressed={language === 'pt'}
        className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5] ${
          language === 'pt'
            ? 'bg-[#272D77] text-[#FEFCFF] font-medium'
            : 'text-[#a9a6b8] hover:text-[#FEFCFF]'
        }`}
      >
        PT
      </button>
    </div>
  )
}

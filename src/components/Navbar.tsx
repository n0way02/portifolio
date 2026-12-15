'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/i18n/LanguageContext'
import LanguageSwitch from '@/components/LanguageSwitch'

export default function Navbar() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  const navLinks = [
    { href: '#about', label: t('nav.about') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#certificates', label: t('nav.certificates') },
    { href: '#contact', label: t('nav.contact') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[#FEFCFF]/[0.08] bg-[#020003]/80 backdrop-blur-xl">
      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#272D77] via-[#7E86F5] to-[#FEFCFF]/80 transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 font-mono text-sm font-medium tracking-tight text-[#FEFCFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5] rounded-md"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#272D77] bg-[#272D77]/35 text-xs font-semibold text-[#FEFCFF] transition-all group-hover:bg-[#272D77] group-hover:border-[#7E86F5]/60">
            &gt;_
          </span>
          <span>
            n0way02<span className="text-[#7E86F5]">.dev</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#c4c1d4] transition-colors hover:text-[#FEFCFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FEFCFF]/10 bg-[#FEFCFF]/[0.03] text-[#FEFCFF] hover:bg-[#FEFCFF]/[0.08] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E86F5]"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#FEFCFF]/[0.08] bg-[#020003] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md py-1.5 text-sm text-[#c4c1d4] hover:text-[#FEFCFF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

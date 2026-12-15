'use client'

import { useRef } from 'react'

type SpotlightCardProps = {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'article'
}

export default function SpotlightCard({
  children,
  className = '',
  as = 'div',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  const Tag = as

  return (
    <Tag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card relative overflow-hidden ${className}`}
    >
      {children}
    </Tag>
  )
}

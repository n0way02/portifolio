'use client'

const stackItems = [
  'C# / .NET',
  'Go',
  'Python',
  'TypeScript',
  'React',
  'Next.js',
  'Java',
  'SQL',
  'Dalamud / ImGui',
  'Discord Bots',
  'REST APIs',
  'Lua',
  'GitHub Actions',
]

export default function TechMarquee() {
  return (
    <div
      aria-label="Technologies"
      className="relative overflow-hidden border-b border-[#FEFCFF]/[0.08] bg-[#05040a]/65 backdrop-blur-md py-4"
    >
      {/* Left/right edge masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#020003] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#020003] to-transparent" />

      <div className="marquee-track flex w-max items-center gap-8">
        {[...stackItems, ...stackItems].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-8 font-mono text-xs tracking-widest uppercase text-[#a9a6b8]"
          >
            <span className="transition-colors hover:text-[#FEFCFF]">{item}</span>
            <span className="h-1 w-1 rounded-full bg-[#272D77]" />
          </div>
        ))}
      </div>
    </div>
  )
}

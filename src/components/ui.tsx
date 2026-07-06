import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Anima o conteúdo quando ele entra na viewport. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${seen ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

/** Eyebrow monoespaçado — a "voz técnica" da marca. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`font-mono text-xs ${dark ? 'text-white/60' : 'text-mute'}`}>{children}</span>
  )
}

/** Cabeçalho padrão de seção. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  dark?: boolean
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {subtitle && <p className={`mt-3 text-lg ${dark ? 'text-white/60' : 'text-body'}`}>{subtitle}</p>}
    </Reveal>
  )
}

/** Chip/tag técnico — mono sobre canvas com hairline. */
export function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`rounded-md px-2 py-1 font-mono text-[11px] leading-none ${
        dark
          ? 'bg-white/[0.06] text-white/70 ring-1 ring-white/10'
          : 'bg-canvas-soft text-body ring-1 ring-hairline'
      }`}
    >
      {children}
    </span>
  )
}

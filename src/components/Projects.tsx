import { useState } from 'react'
import { projects, type Project } from '../data/projects'
import { SectionHeading, Reveal } from './ui'
import { ArrowUpRightIcon, CodeIcon } from './Icons'

const TEAL = '#2dd4bf'

type Look = { bg: string; text: string; muted: string }
type Shade = Look & { p: Project }

function lookFor(r: number, g: number, b: number): Look {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  const dark = lum < 128
  return {
    bg: `rgb(${r},${g},${b})`,
    text: dark ? '#ffffff' : '#161616',
    muted: dark ? 'rgba(255,255,255,0.55)' : 'rgba(22,22,22,0.6)',
  }
}

function buildShades(): Shade[] {
  const n = projects.length
  return projects.map((p, i) => {
    const t = n > 1 ? i / (n - 1) : 0
    const g = Math.round((0.07 + 0.88 * t) * 255)
    return { p, ...lookFor(g, g, g) }
  })
}

function Links({ p, text, muted }: { p: Project; text: string; muted: string }) {
  const stop = (e: React.MouseEvent) => e.stopPropagation()
  return (
    <div className="flex items-center gap-5 text-sm">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noreferrer"
          onClick={stop}
          className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-60"
          style={{ color: text }}
        >
          Ver ao vivo <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      )}
      {p.repo && (
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          onClick={stop}
          className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-60"
          style={{ color: muted }}
        >
          <CodeIcon className="h-4 w-4" /> Código
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const shades = buildShades()
  const [selected, setSelected] = useState(0)

  return (
    <section id="projetos" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <SectionHeading
        eyebrow="02 — trabalhos"
        title="Projetos selecionados."
        subtitle="Clique numa aba pra abrir o projeto."
      />

      <Reveal>
        <div className="hidden overflow-hidden rounded-2xl ring-1 ring-white/10 md:flex md:h-[34rem] lg:h-[40rem]">
          {shades.map((s, i) => (
            <Panel key={s.p.title} s={s} i={i} selected={i === selected} onSelect={() => setSelected(i)} />
          ))}
        </div>
      </Reveal>

      <div className="space-y-4 md:hidden">
        {shades.map((s) => (
          <MobileCard key={s.p.title} s={s} />
        ))}
      </div>
    </section>
  )
}

function Panel({
  s,
  i,
  selected,
  onSelect,
}: {
  s: Shade
  i: number
  selected: boolean
  onSelect: () => void
}) {
  const { p } = s
  // começa com o tom do degradê; ao carregar a 1ª imagem, adota a cor do canto dela
  const [look, setLook] = useState<Look>({ bg: s.bg, text: s.text, muted: s.muted })
  const { bg, text, muted } = look

  function sampleCorner(img: HTMLImageElement) {
    try {
      const c = document.createElement('canvas')
      c.width = 1
      c.height = 1
      const ctx = c.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      const box = Math.max(6, Math.floor(Math.min(img.naturalWidth, img.naturalHeight) * 0.04))
      ctx.drawImage(img, 0, 0, box, box, 0, 0, 1, 1) // média do canto superior-esquerdo (= fundo)
      const d = ctx.getImageData(0, 0, 1, 1).data
      setLook(lookFor(d[0], d[1], d[2]))
    } catch {
      /* imagem cross-origin ou indisponível — mantém o tom do degradê */
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      style={{ background: bg, color: text, flexGrow: selected ? 13 : 1 }}
      className="group relative min-w-[3rem] basis-0 cursor-pointer overflow-hidden outline-none transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
    >
      {/* colapsado */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-between py-8 transition-opacity duration-300 ${
          selected ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <span className="font-mono text-xs" style={{ color: muted }}>
          {String(i + 1).padStart(2, '0')}
        </span>
        <span className="whitespace-nowrap text-lg font-semibold tracking-tight [writing-mode:vertical-rl]">
          {p.title}
        </span>
        <div className="h-[3px] w-8 rounded-full" style={{ background: TEAL }} />
      </div>

      {/* aberto */}
      <div
        className={`absolute inset-0 flex flex-col p-9 transition-opacity duration-500 ${
          selected ? 'opacity-100 delay-150' : 'pointer-events-none opacity-0'
        }`}
      >
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: muted }}>
            {p.subtitle}
          </span>
          <h3 className="mt-2 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{p.title}</h3>
          <div className="mt-3 h-[3px] w-14 rounded-full" style={{ background: TEAL }} />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed" style={{ color: muted }}>
            {p.description}
          </p>
          <p className="mt-3 font-mono text-[11px]" style={{ color: muted }}>
            {p.tags.join('  ·  ')}
          </p>
        </div>

        {/* galeria — mockups (o card já se pinta com o fundo deles) */}
        <div className="my-6 flex min-h-0 flex-1 items-center gap-6 overflow-x-auto">
          {(p.images ?? []).map((src, k) => (
            <img
              key={src}
              src={src}
              alt={p.title}
              loading="lazy"
              onLoad={(e) => {
                e.currentTarget.style.opacity = '1'
                if (k === 0) sampleCorner(e.currentTarget)
              }}
              onError={(e) => (e.currentTarget.style.display = 'none')}
              className="h-full w-auto shrink-0 object-contain opacity-0 transition-opacity duration-500"
            />
          ))}
        </div>

        <div className="shrink-0">
          <Links p={p} text={text} muted={muted} />
        </div>
      </div>
    </div>
  )
}

function MobileCard({ s }: { s: Shade }) {
  const { p, bg, text, muted } = s
  return (
    <div style={{ background: bg, color: text }} className="rounded-2xl p-6">
      <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: muted }}>
        {p.subtitle}
      </span>
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
      <div className="mt-3 h-[3px] w-12 rounded-full" style={{ background: TEAL }} />
      <div className="mt-5 flex gap-4 overflow-x-auto pb-1">
        {(p.images ?? []).map((src) => (
          <img
            key={src}
            src={src}
            alt={p.title}
            loading="lazy"
            onLoad={(e) => (e.currentTarget.style.opacity = '1')}
            onError={(e) => (e.currentTarget.style.display = 'none')}
            className="h-44 w-auto shrink-0 rounded-lg object-contain opacity-0 transition-opacity duration-500"
          />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed" style={{ color: muted }}>
        {p.description}
      </p>
      <p className="mt-4 font-mono text-[11px]" style={{ color: muted }}>
        {p.tags.join('  ·  ')}
      </p>
      <div className="mt-5">
        <Links p={p} text={text} muted={muted} />
      </div>
    </div>
  )
}

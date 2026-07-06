import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { ArrowUpRightIcon, ChevronDownIcon, MailIcon, GitHubIcon, WhatsAppIcon } from './Icons'
import FluidBackground from './FluidBackground'
import { useT } from '../i18n'

// Especialidades que o typewriter digita/apaga. Adicione/edite à vontade.
const ROLES = ['front-end', 'back-end', 'full-stack', 'mobile']

function Typewriter({ prefix, words }: { prefix: string; words: string[] }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(words[0])
      return
    }
    const current = words[wordIndex % words.length]
    let t: ReturnType<typeof setTimeout>
    if (!deleting) {
      if (text === current) {
        t = setTimeout(() => setDeleting(true), 1600)
      } else {
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), 85)
      }
    } else {
      if (text === '') {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
        return
      }
      t = setTimeout(() => setText(current.slice(0, text.length - 1)), 45)
    }
    return () => clearTimeout(t)
  }, [text, deleting, wordIndex, words])

  // linha inteira centralizada — "Developer" + palavra se movem juntos
  return (
    <span className="whitespace-nowrap">
      <span className="text-white/55">{prefix}</span>
      <span className="text-white">{text}</span>
      <span className="tw-caret" aria-hidden>
        |
      </span>
    </span>
  )
}

export default function Hero() {
  const { contacts } = site
  const t = useT()
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#06060a] px-6 text-white sm:px-8"
    >
      {/* base sutil — fallback caso o WebGL não carregue */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(70% 60% at 50% 38%, rgba(255,255,255,0.05), transparent 72%)' }}
      />

      {/* fundo: fumaça fluida custom (WebGL, reage ao mouse) */}
      <FluidBackground />

      {/* vinheta escura no centro — mantém o texto legível */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(62% 55% at 50% 48%, rgba(6,6,10,0.62), transparent 78%)' }}
      />

      {/* grão sutil (textura) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-screen">
        <svg className="h-full w-full">
          <filter id="heroGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrain)" />
        </svg>
      </div>

      {/* conteúdo centralizado */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/55 sm:text-sm">
          {site.name}
        </p>

        <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
          <Typewriter prefix={`${t('hero.devWord')} `} words={ROLES} />
        </h1>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#projetos" className="btn btn-on-dark h-11 px-5 text-base">
            {t('hero.ctaProjects')}
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
          <a href="#contato" className="btn btn-ghost-dark h-11 px-5 text-base">
            {t('hero.ctaContact')}
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          <a
            href={`mailto:${contacts.email}`}
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <MailIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={contacts.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={contacts.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>

      {/* seta de scroll */}
      <div className="relative z-10 flex justify-center pb-8">
        <a
          href="#sobre"
          aria-label={t('hero.scrollAria')}
          className="bob text-white/50 transition-colors hover:text-white"
        >
          <ChevronDownIcon className="h-6 w-6" />
        </a>
      </div>
    </section>
  )
}

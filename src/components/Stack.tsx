import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siVite,
  siReactrouter,
  siNodedotjs,
  siPython,
  siSupabase,
  siPostgresql,
  siGit,
  siGithub,
  siVercel,
  siStripe,
  siResend,
  siFlutter,
  siDart,
  siFigma,
} from 'simple-icons'
import { site } from '../data/site'
import { Reveal, Eyebrow } from './ui'

type Icon = { title: string; path: string }

const groups: { group: string; items: Icon[] }[] = [
  {
    group: 'Front-end',
    items: [siReact, siNextdotjs, siTypescript, siJavascript, siTailwindcss, siVite, siReactrouter],
  },
  {
    group: 'Back-end & Dados',
    items: [siNodedotjs, siPython, siSupabase, siPostgresql],
  },
  {
    group: 'Ferramentas & Deploy',
    items: [siGit, siGithub, siVercel, siStripe, siResend, siFlutter, siDart, siFigma],
  },
]

function Logo({ icon }: { icon: Icon }) {
  return (
    <div className="group flex w-16 flex-col items-center gap-2">
      <div className="grid h-14 w-14 place-items-center rounded-xl bg-white/[0.03] ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-white/[0.06] group-hover:ring-white/25">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-white/45 transition-colors duration-300 group-hover:fill-white"
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      </div>
      <span className="text-center text-[11px] leading-tight text-white/40 transition-colors group-hover:text-white/75">
        {icon.title}
      </span>
    </div>
  )
}

export default function Stack() {
  return (
    <section id="stack" className="relative flex min-h-[100svh] w-full flex-col justify-center px-6 py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        {/* 03 — stack */}
        <Reveal>
          <Eyebrow>03 — stack</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Ferramentas do dia a dia.
          </h2>
          <p className="mt-3 max-w-md text-white/55">
            Tecnologias que uso pra levar um produto do primeiro commit até a produção.
          </p>

          <div className="mt-10 space-y-9">
            {groups.map((g) => (
              <div key={g.group}>
                <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-white/40">{g.group}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-6">
                  {g.items.map((icon) => (
                    <Logo key={icon.title} icon={icon} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 04 — experiência */}
        <Reveal delay={140}>
          <Eyebrow>04 — experiência</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Onde trabalho.</h2>
          <p className="mt-3 text-white/55">Minha estrada até aqui.</p>

          <div className="mt-12 space-y-14">
            {site.experience.map((e, i) => (
              <div key={e.company} className="relative pl-8">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-white/80 bg-[#0a0a0b]" />
                {i < site.experience.length - 1 && (
                  <span className="absolute left-[5px] top-6 h-[calc(100%+3.5rem)] w-px bg-white/12" />
                )}
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">{e.company}</h3>
                  {e.current && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">· atual</span>
                  )}
                </div>
                <p className="mt-2 text-white/65">{e.role}</p>
                <p className="mt-1 font-mono text-xs text-white/35">{e.period}</p>
              </div>
            ))}
          </div>

          <a
            href="#contato"
            className="group mt-14 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
          >
            Aberto a novos desafios
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

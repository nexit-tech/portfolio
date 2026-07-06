import { site } from '../data/site'
import { Reveal, Eyebrow } from './ui'
import { ArrowUpRightIcon } from './Icons'
import { useT } from '../i18n'
import { asset } from '../cdn'

function AboutText() {
  const t = useT()
  return (
    <div>
      <Eyebrow>{t('about.eyebrow')}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
        {t('about.heading')}
      </h2>

      <div className="mt-5 space-y-4 leading-relaxed text-white/65">
        {site.bioKeys.map((k) => (
          <p key={k}>{t(k)}</p>
        ))}
      </div>

      {/* stats como texto (sem cards) */}
      <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
        {site.stats.map((s) =>
          s.href ? (
            <a key={s.tKey} href={s.href} target="_blank" rel="noreferrer" className="group">
              <div className="text-2xl font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-white/70">
                {s.k}
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-xs uppercase tracking-wider text-white/40 transition-colors group-hover:text-white/70">
                {t(s.tKey)}
                <ArrowUpRightIcon className="h-3 w-3" />
              </div>
            </a>
          ) : (
            <div key={s.tKey}>
              <div className="text-2xl font-semibold tracking-[-0.02em] text-white">{s.k}</div>
              <div className="mt-0.5 text-xs uppercase tracking-wider text-white/40">{t(s.tKey)}</div>
            </div>
          ),
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="sobre" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* foto ocupando a tela inteira */}
      <img
        src={asset('about.png')}
        alt="Nathan Rodrigues"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[20%_35%]"
      />

      {/* gradiente que escurece a direita (desktop) — legibilidade sobre o vazio */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'linear-gradient(90deg, transparent 26%, rgba(10,10,11,0.55) 46%, rgba(10,10,11,0.96) 72%)' }}
      />
      {/* gradiente inferior (mobile) — texto legível embaixo */}
      <div
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{ background: 'linear-gradient(0deg, rgba(10,10,11,0.97) 10%, transparent 55%)' }}
      />

      {/* texto — direita no desktop, base no mobile, alinhado ao grid do site */}
      <div className="absolute inset-0 flex items-end lg:items-center">
        <div className="mx-auto flex w-full max-w-6xl justify-center px-6 lg:justify-end">
          <Reveal className="w-full max-w-xl pb-16 lg:w-[46%] lg:pb-0">
            <AboutText />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

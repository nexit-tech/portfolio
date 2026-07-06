import type { ReactNode } from 'react'
import { site } from '../data/site'
import { Reveal } from './ui'
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons'

type Link = { label: string; href: string; icon: ReactNode; external?: boolean }

export default function Contact() {
  const { contacts } = site

  const links: Link[] = [
    { label: 'Email', href: `mailto:${contacts.email}`, icon: <MailIcon className="h-7 w-7" /> },
    { label: 'GitHub', href: contacts.github, icon: <GitHubIcon className="h-7 w-7" />, external: true },
  ]
  if (contacts.linkedin)
    links.push({ label: 'LinkedIn', href: contacts.linkedin, icon: <LinkedInIcon className="h-7 w-7" />, external: true })
  if (contacts.whatsapp)
    links.push({ label: 'WhatsApp', href: contacts.whatsapp, icon: <WhatsAppIcon className="h-7 w-7" />, external: true })

  return (
    <section
      id="contato"
      className="relative flex min-h-[100svh] w-full flex-col justify-center border-t border-white/5 px-6 py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="block font-mono text-xs text-white/45">05 — contato</span>
          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            Vamos construir algo juntos?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/55">
            Aberto a freelas, projetos e vagas full-stack. Me chame pelo canal que preferir — respondo rápido.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 flex items-center justify-center gap-9">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                aria-label={l.label}
                title={l.label}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="text-white/40 transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
              >
                {l.icon}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

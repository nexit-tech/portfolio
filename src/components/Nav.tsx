import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { GitHubIcon } from './Icons'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#stack', label: 'Stack' },
  { href: '#contato', label: 'Contato' },
]

export default function Nav() {
  // A navbar só aparece depois de sair do hero (rolar além da capa).
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('home')
      const heroH = hero ? hero.offsetHeight : window.innerHeight
      setShow(window.scrollY > heroH - 80)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-hairline bg-canvas-soft/80 backdrop-blur-xl transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-white font-mono text-sm font-semibold text-[#0a0a0b]">
            N
          </span>
          <span className="text-sm font-medium tracking-[-0.01em] text-ink">{site.name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm text-body transition-colors hover:bg-white/[0.06] hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={site.contacts.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-8 w-8 place-items-center rounded-md text-body transition-colors hover:bg-white/[0.06] hover:text-ink"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <a href="#contato" className="btn btn-on-dark h-8 px-3 text-sm !rounded-md">
            Contato
          </a>
        </div>
      </nav>
    </header>
  )
}

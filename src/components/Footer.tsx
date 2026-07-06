import { site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-hairline bg-canvas-soft px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-mute sm:flex-row">
        <p className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-white font-mono text-[10px] font-semibold text-[#0a0a0b]">
            N
          </span>
          <span className="text-body">
            © {year} {site.name} · {site.brand}
          </span>
        </p>
        <p className="font-mono text-xs text-mute">feito com React · Vite · Tailwind · Geist</p>
      </div>
    </footer>
  )
}

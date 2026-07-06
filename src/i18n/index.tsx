// ============================================================================
//  i18n leve (sem lib): contexto de idioma + hook t() + seletor PT/EN/ES.
// ============================================================================
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dict, type Lang } from './dict'

const LANGS: Lang[] = ['pt', 'en', 'es']
const STORAGE_KEY = 'nr.lang'

/** Idioma inicial: escolha salva > idioma do navegador > inglês. */
function detectLang(): Lang {
  if (typeof window === 'undefined') return 'pt'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pt' || saved === 'en' || saved === 'es') return saved
  } catch {
    /* localStorage indisponível */
  }
  const nav = (navigator.language || '').toLowerCase()
  if (nav.startsWith('pt')) return 'pt'
  if (nav.startsWith('es')) return 'es'
  return 'en'
}

type I18nCtx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string }
const Ctx = createContext<I18nCtx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const value = useMemo<I18nCtx>(
    () => ({ lang, setLang, t: (key) => dict[lang][key] ?? dict.pt[key] ?? key }),
    [lang],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n(): I18nCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n precisa estar dentro de <LangProvider>')
  return ctx
}

/** Atalho: retorna só a função de tradução. */
export function useT() {
  return useI18n().t
}

/** Seletor de idioma — fixo no canto superior direito, sempre visível. */
export function LanguageSwitcher() {
  const { lang, setLang } = useI18n()
  return (
    <div className="fixed right-4 top-4 z-50 flex items-center gap-1.5 font-mono text-xs mix-blend-difference sm:right-6 sm:top-6">
      {LANGS.map((l, i) => (
        <div key={l} className="flex items-center gap-1.5">
          {i > 0 && <span className="select-none text-white/25">/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            aria-label={`Mudar idioma para ${l.toUpperCase()}`}
            className={`uppercase tracking-wider transition-opacity duration-200 ${
              lang === l ? 'text-white' : 'text-white/40 hover:text-white/75'
            }`}
          >
            {l}
          </button>
        </div>
      ))}
    </div>
  )
}

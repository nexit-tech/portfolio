import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Stack from './components/Stack'
import Contact from './components/Contact'
import { LangProvider, LanguageSwitcher } from './i18n'

export default function App() {
  return (
    <LangProvider>
      <div className="min-h-screen bg-canvas-soft text-ink antialiased">
        <LanguageSwitcher />
        <main>
          <Hero />
          <About />
          <Projects />
          <Stack />
          <Contact />
        </main>
      </div>
    </LangProvider>
  )
}

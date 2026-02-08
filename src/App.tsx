import { Navbar } from './components/Navbar'
import { ParticleBackground } from './components/ParticleBackground'
import { ThemeProvider } from './theme/ThemeProvider'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        <ParticleBackground />
        {/* Faint radial highlight behind hero for focus */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-1/2 top-[20%] z-0 h-[70vmin] w-[120vmax] -translate-x-1/2 -translate-y-1/2 opacity-0 dark:opacity-100"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(56, 189, 248, 0.08) 0%, rgba(34, 211, 238, 0.03) 40%, transparent 70%)',
          }}
        />

        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        <footer className="relative z-10 border-t border-white/10 py-10 text-center text-sm text-slate-600 dark:text-slate-400">
          <div className="mx-auto max-w-6xl px-4">
            © {new Date().getFullYear()} HemU. Built with React, Tailwind, Framer Motion.
          </div>
        </footer>
      </div>
    </ThemeProvider>
  )
}


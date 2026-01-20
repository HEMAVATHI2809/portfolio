import { Navbar } from './components/Navbar'
import { StarFallBackground } from './components/StarFallBackground'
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
        <StarFallBackground />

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


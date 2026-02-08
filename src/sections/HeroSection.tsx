import { Reveal } from '../components/Reveal'
import { TypingHeading } from '../components/TypingHeading'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function HeroSection() {
  return (
    <section id="home" className="relative z-10 scroll-mt-24">
      <Reveal>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:gap-16 md:py-24 lg:py-28">
          <div className="max-w-xl">
            <TypingHeading />
            <p className="mt-5 text-lg text-slate-700 dark:text-slate-300 md:text-xl">
              Aspiring Full-Stack Developer
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <button
                onClick={() => scrollToId('projects')}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-350 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                type="button"
              >
                View Projects
              </button>
              <a
                href="/Hemavathi-KS-Resume (2) (1).pdf"
                download="Hemavathi-KS-Resume.pdf"
                className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white/90 px-7 py-3.5 text-sm font-medium text-slate-800 shadow-md transition-all duration-350 hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-lg dark:border-slate-600 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-cyan-400/60"
              >
                Download Resume
              </a>
              <button
                onClick={() => scrollToId('contact')}
                className="rounded-xl border-2 border-slate-300/80 bg-white/60 px-7 py-3.5 text-sm font-medium text-slate-800 backdrop-blur-sm transition-all duration-350 hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-white/80 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:bg-slate-800/80"
                type="button"
              >
                Contact Me
              </button>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Gradient ring */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-500 opacity-40 blur-xl transition-opacity duration-400 group-hover:opacity-60 dark:opacity-30 dark:group-hover:opacity-50" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-400/80 via-sky-400/80 to-indigo-500/80 p-1 opacity-90 dark:opacity-70">
                <div className="h-full w-full rounded-full bg-slate-50 dark:bg-slate-900" />
              </div>
              <img
                src="/profile.svg"
                alt="Hemavathi"
                loading="eager"
                className="relative h-56 w-56 rounded-full object-cover shadow-2xl transition-transform duration-400 ease-out hover:scale-105 md:h-72 md:w-72"
                style={{ clipPath: 'circle(50% at 50% 50%)' }}
              />
              <div
                className="absolute inset-0 -z-10 rounded-full transition-transform duration-400"
                style={{ animation: 'float 4s ease-in-out infinite' }}
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function HeroSection() {
  return (
    <section id="home" className="relative z-10 scroll-mt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Hi, I’m{' '}
            <span className="bg-gradient-to-r from-cyan-700 via-sky-700 to-indigo-700 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-300 dark:to-indigo-300">
              Hemavathi
            </span>
            .
          </h1>

          <p className="mt-3 text-lg text-slate-800 dark:text-slate-300">
             Aspiring Full-Stack Developer 
          </p>

          <p className="mt-6 max-w-xl text-slate-800 dark:text-slate-300">
            I love building modern interfaces, shipping clean code, and learning new tools.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => scrollToId('projects')}
              className="rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-6 py-3 font-medium text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.35)]"
              type="button"
            >
              View Projects
            </button>
            <a
              href="/Hemavathi%20K.S%20-%20085.pdf"
              download="Hemavathi-KS-Resume.pdf"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-950 shadow-sm dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
            >
              Download Resume
            </a>
            <button
              onClick={() => scrollToId('contact')}
              className="rounded-xl border border-white/15 bg-white/10 px-6 py-3 font-medium text-slate-900 backdrop-blur-md transition-colors dark:text-slate-100"
              type="button"
            >
              Contact Me
            </button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-cyan-400/20 blur-2xl" />
            <img
              src="/profile.svg"
              alt="Profile"
              loading="lazy"
              className="relative h-52 w-52 rounded-full border border-white/15 bg-white/10 object-cover shadow-[0_0_60px_rgba(56,189,248,0.25)] backdrop-blur-md md:h-64 md:w-64"
            />
          </div>
        </div>
      </div>
    </section>
  )
}


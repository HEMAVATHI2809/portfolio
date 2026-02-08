import type { Project } from '../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const demoLink = project.demoUrl && !project.demoUrl.includes('example') ? project.demoUrl : project.githubUrl

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 shadow-xl shadow-slate-200/40 backdrop-blur-xl transition-all duration-350 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-cyan-300/50 hover:shadow-2xl hover:shadow-cyan-500/15 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-slate-950/40 dark:hover:border-cyan-400/40 dark:hover:shadow-cyan-500/10">
      <div className="relative flex h-full flex-col">
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-48 w-full object-cover transition-transform duration-400 ease-out group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 pt-2">
  
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300/80 bg-white/80 px-5 py-2.5 text-sm font-medium text-slate-800 transition-all duration-350 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:bg-cyan-50/80 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-500/10"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

import type { Project } from '../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/25">
      <div className="relative">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-44 w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-70" />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{project.title}</h3>
        <p className="mt-2 text-slate-800 dark:text-slate-300">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-800 backdrop-blur-md dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-950 backdrop-blur-md transition-colors dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub Repository
          </a>
          <a
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-4 py-2 text-sm font-medium text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.20)]"
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo
          </a>
        </div>
      </div>
    </article>
  )
}


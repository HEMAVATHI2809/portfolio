import type { ReactNode } from 'react'

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="relative z-10 scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 md:mb-14">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-cyan-700 via-sky-700 to-indigo-700 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-300 dark:to-indigo-300">
              {title}
            </span>
          </h2>
          {subtitle ? (
            <p className="mt-2 max-w-2xl text-slate-800 dark:text-slate-300">{subtitle}</p>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  )
}


import type { ReactNode } from 'react'

export function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode
  label: string
  value: string
  href: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/75 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-350 ease-out hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-slate-950/30"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-900 shadow-inner transition-colors duration-350 group-hover:border-cyan-300 group-hover:bg-cyan-50/80 dark:border-white/10 dark:bg-slate-950/40 dark:text-cyan-100 dark:group-hover:border-cyan-300 dark:group-hover:bg-cyan-500/15">
          <span className="opacity-90">{icon}</span>
        </div>
        <div>
          <div className="text-sm text-slate-600 dark:text-slate-400">{label}</div>
          <div className="font-medium text-slate-900 dark:text-slate-100">{value}</div>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm font-medium text-cyan-600 transition-colors duration-350 group-hover:text-cyan-400 dark:text-cyan-300 dark:group-hover:text-cyan-200">
        <span>Open</span>
        <span aria-hidden="true">↗</span>
      </div>
    </a>
  )
}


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
      className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/25"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-900 shadow-inner dark:border-white/10 dark:bg-slate-950/40 dark:text-cyan-100">
          <span className="opacity-90">{icon}</span>
        </div>
        <div>
          <div className="text-sm text-slate-600 dark:text-slate-400">{label}</div>
          <div className="font-medium text-slate-900 dark:text-slate-100">{value}</div>
        </div>
      </div>
      <div className="text-sm text-cyan-600 dark:text-cyan-300">Open</div>
    </a>
  )
}


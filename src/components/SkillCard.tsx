export function SkillCard({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/25">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-sm font-semibold text-slate-900 shadow-inner dark:border-white/10 dark:bg-slate-950/40 dark:text-cyan-100">
          {icon}
        </div>
        <div className="font-medium text-slate-900 dark:text-slate-100">{name}</div>
      </div>
    </div>
  )
}


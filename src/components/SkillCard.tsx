export function SkillCard({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="group rounded-2xl border border-slate-200/90 bg-white/75 p-4 shadow-[0_14px_35px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-350 ease-out hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-slate-950/30">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-sm font-semibold text-slate-900 shadow-inner transition-colors duration-350 group-hover:border-cyan-300 group-hover:bg-cyan-50/80 dark:border-white/10 dark:bg-slate-950/40 dark:text-cyan-100 dark:group-hover:border-cyan-300 dark:group-hover:bg-cyan-500/15">
          {icon}
        </div>
        <div className="font-medium text-slate-900 transition-colors duration-350 group-hover:text-slate-950 dark:text-slate-100 dark:group-hover:text-white">
          {name}
        </div>
      </div>
    </div>
  )
}


import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../theme/ThemeProvider'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="relative inline-flex h-10 w-16 items-center rounded-full border border-white/10 bg-white/10 p-1 text-slate-900 shadow-sm backdrop-blur-md transition-colors hover:bg-white/15 dark:text-slate-100"
    >
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-900 shadow transition-transform dark:bg-slate-900/80 dark:text-slate-100"
        style={{ transform: `translateX(${isDark ? 24 : 0}px)` }}
      >
        {isDark ? <FiMoon strokeWidth={2.6} /> : <FiSun strokeWidth={2.6} />}
      </span>
    </button>
  )
}


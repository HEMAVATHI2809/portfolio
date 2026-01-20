export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'portfolio.theme'

export function getPreferredTheme(): ThemeMode {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
  return prefersDark ? 'dark' : 'light'
}

export function setStoredTheme(theme: ThemeMode) {
  localStorage.setItem(STORAGE_KEY, theme)
}

export function applyThemeClass(theme: ThemeMode) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
}


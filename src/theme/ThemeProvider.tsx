import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { applyThemeClass, getPreferredTheme, setStoredTheme, type ThemeMode } from './theme'

type ThemeContextValue = {
  theme: ThemeMode
  toggleTheme: () => void
  setTheme: (t: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      return getPreferredTheme()
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    applyThemeClass(theme)
    try {
      setStoredTheme(theme)
    } catch {
      // ignore
    }
  }, [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: (t) => setThemeState(t),
      toggleTheme: () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}


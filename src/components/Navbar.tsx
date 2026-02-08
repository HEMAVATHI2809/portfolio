import type React from 'react'
import { useEffect, useState } from 'react'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const

function scrollToHash(href: string) {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-20 border-b border-white/10 backdrop-blur-xl transition-colors duration-350 ${
        scrolled ? 'bg-white/80 shadow-[0_10px_30px_rgba(15,23,42,0.22)] dark:bg-slate-950/80' : 'bg-white/40 dark:bg-slate-950/40'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#home"
          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault()
            scrollToHash('#home')
          }}
          className="group inline-flex items-center gap-2 font-heading text-lg font-semibold tracking-tight"
        >
          <span className="relative">
            Hemavathi
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan-400 transition-all group-hover:w-full" />
          </span>
          <span className="text-cyan-400">•</span>
          <span className="text-slate-600 dark:text-slate-400">Portfolio</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault()
                scrollToHash(item.href)
              }}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}


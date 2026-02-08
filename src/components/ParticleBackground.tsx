import { useCallback, useEffect, useRef } from 'react'

const PARTICLE_COUNT = 50
const CONNECT_DISTANCE = 130
const MOUSE_INFLUENCE = 80
const MOUSE_RADIUS = 150

type Particle = { x: number; y: number; vx: number; vy: number; r: number; baseX: number; baseY: number }

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function isDarkMode() {
  if (typeof document === 'undefined') return true
  return document.documentElement.classList.contains('dark')
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })

  const onMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = 1
    let particles: Particle[] = []
    let raf = 0

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(PARTICLE_COUNT, Math.floor((w * h) / 20000))
      particles = Array.from({ length: Math.max(35, count) }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: 0,
        vy: 0,
        r: rand(2, 3.5),
        baseX: 0,
        baseY: 0,
      }))
      particles.forEach((p) => {
        p.baseX = p.x
        p.baseY = p.y
      })
    }

    const draw = () => {
      const dark = isDarkMode()
      ctx.clearRect(0, 0, w, h)

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const dx = mx - p.x
        const dy = my - p.y
        const dist = Math.hypot(dx, dy)
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (1 - dist / MOUSE_RADIUS) * MOUSE_INFLUENCE
          p.vx -= (dx / dist) * force * 0.08
          p.vy -= (dy / dist) * force * 0.08
        }
        p.vx += (p.baseX - p.x) * 0.02
        p.vy += (p.baseY - p.y) * 0.02
        p.vx *= 0.92
        p.vy *= 0.92
        p.x += p.vx
        p.y += p.vy
        p.x = Math.max(0, Math.min(w, p.x))
        p.y = Math.max(0, Math.min(h, p.y))

        if (dark) {
          const nearMouse = dist < MOUSE_RADIUS ? 1 - dist / MOUSE_RADIUS : 0
          const alpha = 0.5 + 0.4 * nearMouse + 0.2 * Math.random()
          const alphaClamp = Math.min(1, alpha)

          ctx.shadowBlur = 14
          ctx.shadowColor = 'rgba(56, 189, 248, 0.7)'
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(148, 213, 255, ${alphaClamp})`
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.shadowColor = 'transparent'
        } else {
          const nearMouse = dist < MOUSE_RADIUS ? 1 - dist / MOUSE_RADIUS : 0
          const alpha = 0.45 + 0.35 * nearMouse
          ctx.shadowBlur = 10
          ctx.shadowColor = 'rgba(34, 211, 238, 0.4)'
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(34, 148, 211, ${alpha})`
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.shadowColor = 'transparent'
        }
      }

      if (dark) {
        ctx.strokeStyle = 'rgba(148, 213, 255, 0.22)'
        ctx.lineWidth = 1.2
      } else {
        ctx.strokeStyle = 'rgba(34, 148, 211, 0.28)'
        ctx.lineWidth = 1.1
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < CONNECT_DISTANCE) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            const lineAlpha = dark ? 0.35 * (1 - d / CONNECT_DISTANCE) + 0.15 : 0.3 * (1 - d / CONNECT_DISTANCE) + 0.18
            ctx.globalAlpha = Math.min(1, lineAlpha)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const loop = () => {
      if (!prefersReduced) draw()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [onMouseMove])

  return (
    <>
      {/* Deep dark gradient - visible in dark mode for immersive particle look */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500 dark:opacity-100"
        style={{
          background: 'linear-gradient(180deg, #0f172a 0%, #0a0f1a 50%, #020617 100%)',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-90 dark:opacity-95"
      />
    </>
  )
}

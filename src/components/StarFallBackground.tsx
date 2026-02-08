import { useEffect, useRef } from 'react'

type Star = {
  x: number
  y: number
  r: number
  vy: number
  a: number
}

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export function StarFallBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let stars: Star[] = []
    let w = 0
    let h = 0
    let dpr = 1

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    const resize = () => {
      const { innerWidth, innerHeight } = window
      w = innerWidth
      h = innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.round(Math.sqrt(w * h) / 10) // scales gently with screen area
      stars = Array.from({ length: Math.max(70, Math.min(count, 160)) }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(0.6, 1.6),
        vy: rand(10, 26), // px/sec
        a: rand(0.18, 0.55),
      }))
    }

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h)

      // subtle vignette wash (keeps light theme clean, dark theme deep)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)'
      ctx.fillRect(0, 0, w, h)

      for (const s of stars) {
        s.y += (s.vy * dt) / 1000
        if (s.y - s.r > h) {
          s.y = -s.r
          s.x = rand(0, w)
        }

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(56, 189, 248, ${s.a})`
        ctx.fill()
      }
    }

    let last = performance.now()
    const loop = (t: number) => {
      const dt = Math.min(50, t - last)
      last = t
      if (!prefersReduced) draw(dt)
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-50 transition-opacity duration-500 motion-reduce:opacity-15"
    />
  )
}


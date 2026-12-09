import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../lib/hooks'

interface Star {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  a: number
  tw: number
}

/**
 * Fixed animated background: 3 blurred neon halos (cyan / red / blue) (slow CSS transforms)
 * + a lightweight canvas of drifting stars.
 * - fewer particles on small screens
 * - paused when the tab is hidden
 * - disabled entirely with prefers-reduced-motion
 */
export function Background() {
  const reduced = usePrefersReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let stars: Star[] = []
    let raf = 0
    let last = performance.now()
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const init = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 768 ? 35 : 90
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.06,
        vy: -(Math.random() * 0.08 + 0.02),
        a: Math.random() * 0.6 + 0.2,
        tw: Math.random() * Math.PI * 2,
      }))
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.tw += 0.02 * dt
        if (s.y < -2) s.y = h + 2
        if (s.x < -2) s.x = w + 2
        if (s.x > w + 2) s.x = -2
        const alpha = s.a * (0.65 + 0.35 * Math.sin(s.tw))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(215,238,255, ${alpha})`
        ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start())
    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(init, 150)
    }

    init()
    start()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-halo-1 absolute -left-[15%] -top-[20%] h-[60vmax] w-[60vmax] rounded-full bg-accent-600/[0.10] blur-[120px]" />
      <div className="animate-halo-2 absolute -right-[20%] top-[20%] h-[55vmax] w-[55vmax] rounded-full bg-ember-600/[0.09] blur-[130px]" />
      <div className="animate-halo-3 absolute -bottom-[25%] left-[20%] h-[50vmax] w-[50vmax] rounded-full bg-blue-600/[0.08] blur-[140px]" />
      {!reduced && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}
    </div>
  )
}

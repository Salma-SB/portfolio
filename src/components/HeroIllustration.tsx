import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Brain, Database, ShieldCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useRichMotion } from '../lib/hooks'
import { Logo } from './ui/Logo'

/** Small floating glass card, wrapped so depth (translateZ) and float (CSS) don't conflict. */
function FloatCard({
  className,
  depth,
  duration,
  delay = 0,
  children,
}: {
  className: string
  depth: number
  duration: number
  delay?: number
  children: React.ReactNode
}) {
  return (
    <div className={`absolute ${className}`} style={{ transform: `translateZ(${depth}px)` }}>
      <div
        className="animate-float rounded-xl border border-accent-400/30 bg-accent-950/50 p-2.5 shadow-[0_10px_40px_-10px_rgba(0,200,240,0.6)] backdrop-blur-md"
        style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    </div>
  )
}

function CodeLines({ widths }: { widths: number[] }) {
  return (
    <div className="space-y-1.5">
      {widths.map((w, i) => (
        <div
          key={i}
          className={`h-1.5 rounded-full ${i % 3 === 0 ? 'bg-accent-400/80' : i % 3 === 1 ? 'bg-ember-300/50' : 'bg-ember-300/50'}`}
          style={{ width: w }}
        />
      ))}
    </div>
  )
}

/**
 * Placeholder hero illustration (laptop + floating cards + orbit ring).
 * Continuous float, 3D parallax following the mouse (desktop only).
 */
export function HeroIllustration() {
  const rich = useRichMotion()
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotateY = useTransform(sx, [-1, 1], [-12, 12])
  const rotateX = useTransform(sy, [-1, 1], [10, -10])

  useEffect(() => {
    if (!rich) return
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [rich, mx, my])

  return (
    <div ref={ref} className="relative mx-auto aspect-[5/4] w-full max-w-[560px] [perspective:1200px]" aria-hidden="true">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={rich ? { rotateX, rotateY } : undefined}
      >
        {/* glow */}
        <div className="absolute inset-[15%] rounded-full bg-accent-600/30 blur-3xl" />

        {/* orbit ring */}
        <div className="absolute inset-0 grid place-items-center" style={{ transform: 'translateZ(-40px)' }}>
          <div className="h-[92%] w-[92%] [transform:rotateX(72deg)_rotateZ(-14deg)]">
            <div className="animate-spin-slow relative h-full w-full rounded-full border border-accent-400/40 shadow-[0_0_40px_rgba(0,200,240,0.35)]">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-300 shadow-[0_0_16px_4px_rgba(103,232,249,0.8)]" />
              <span className="absolute bottom-[14%] right-[6%] h-2 w-2 rounded-full bg-ember-300 shadow-[0_0_12px_3px_rgba(255,77,109,0.7)]" />
            </div>
          </div>
        </div>

        {/* laptop */}
        <div className="absolute inset-[12%_8%_10%_8%]" style={{ transform: 'translateZ(20px)' }}>
          <div className="animate-float h-full w-full" style={{ animationDuration: '7s' }}>
            <svg viewBox="0 0 400 300" className="h-full w-full drop-shadow-[0_30px_50px_rgba(12,74,110,0.6)]">
              <defs>
                <linearGradient id="hero-screen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#0F1A2A" />
                  <stop offset="1" stopColor="#060A12" />
                </linearGradient>
                <linearGradient id="hero-frame" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2DE2FF" />
                  <stop offset="1" stopColor="#0C4A6E" />
                </linearGradient>
                <linearGradient id="hero-base" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#A1A1AA" />
                  <stop offset="1" stopColor="#3F3F46" />
                </linearGradient>
                <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#2DE2FF" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#2DE2FF" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="200" cy="250" rx="180" ry="18" fill="#0099CC" opacity="0.35" />
              {/* screen */}
              <rect x="68" y="28" width="264" height="172" rx="12" fill="url(#hero-frame)" />
              <rect x="76" y="36" width="248" height="156" rx="7" fill="url(#hero-screen)" />
              {/* sidebar + code */}
              <rect x="86" y="48" width="44" height="132" rx="5" fill="#ffffff" opacity="0.05" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x="92" y={58 + i * 18} width={20 + (i % 3) * 6} height="5" rx="2.5" fill="#2DE2FF" opacity={0.35 + (i % 2) * 0.25} />
              ))}
              {[
                [140, 52, 90], [150, 66, 120], [150, 80, 70], [140, 94, 60],
                [140, 150, 110], [150, 164, 80], [140, 178, 50],
              ].map(([x, y, w], i) => (
                <rect key={i} x={x} y={y} width={w} height="5" rx="2.5" fill={i % 2 ? '#67E8F9' : '#FF4D6D'} opacity="0.55" />
              ))}
              <circle cx="255" cy="122" r="34" fill="url(#hero-glow)" opacity="0.6" />
              <text x="255" y="134" textAnchor="middle" fontSize="34" fontWeight="700" fill="#CFFAFE" fontFamily="ui-monospace, monospace">
                {'</>'}
              </text>
              {/* hinge + base */}
              <rect x="60" y="200" width="280" height="6" rx="3" fill="#0C4A6E" />
              <path d="M44 206 H356 L388 236 Q390 244 380 244 H20 Q10 244 12 236 Z" fill="url(#hero-base)" />
              <path d="M44 206 H356 L388 236 H12 Z" fill="#ffffff" opacity="0.06" />
              <rect x="170" y="226" width="60" height="9" rx="3" fill="#ffffff" opacity="0.12" />
              {Array.from({ length: 3 }).map((_, r) => (
                <rect key={r} x={70 - r * 8} y={210 + r * 5} width={260 + r * 16} height="2.5" rx="1" fill="#67E8F9" opacity="0.18" />
              ))}
            </svg>
          </div>
        </div>

        {/* floating cards — each at its own depth and speed */}
        <FloatCard className="left-[2%] top-[18%]" depth={60} duration={5.5}>
          <CodeLines widths={[46, 30, 38, 22]} />
        </FloatCard>
        <FloatCard className="right-[3%] top-[8%]" depth={80} duration={6.5} delay={0.8}>
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-accent-500/40 to-ember-600/30">
            <Logo size={30} />
          </div>
        </FloatCard>
        <FloatCard className="bottom-[14%] left-[4%]" depth={90} duration={7.5} delay={0.4}>
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-accent-200" />
            <CodeLines widths={[36, 24]} />
          </div>
        </FloatCard>
        <FloatCard className="bottom-[22%] right-[1%]" depth={70} duration={5} delay={1.2}>
          <div className="flex items-center gap-2">
            <Database size={18} className="text-accent-200" />
            <CodeLines widths={[30, 42]} />
          </div>
        </FloatCard>
        <FloatCard className="left-[28%] top-[0%]" depth={40} duration={8} delay={0.2}>
          <Brain size={18} className="text-ember-200" />
        </FloatCard>
      </motion.div>
    </div>
  )
}

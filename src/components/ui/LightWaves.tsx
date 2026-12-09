import { useId } from 'react'

const palettes = {
  hero: ['#FF2D55', '#3B82F6', '#00C8F0'],
  footer: ['#39FF88', '#3B82F6', '#FF2D55'],
} as const

interface Props {
  className?: string
  variant?: keyof typeof palettes
  /** mirror horizontally */
  flip?: boolean
}

const PATHS = [
  'M0 250 C 260 150, 520 300, 820 200 S 1250 90, 1440 170',
  'M0 280 C 300 200, 600 320, 900 240 S 1300 150, 1440 210',
  'M0 220 C 240 130, 560 260, 860 170 S 1240 70, 1440 130',
]

/** Decorative neon light streaks (pure SVG, slow transform-only drift). */
export function LightWaves({ className = '', variant = 'hero', flip = false }: Props) {
  const id = useId().replace(/:/g, '')
  const colors = palettes[variant]
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="animate-wave h-full w-[115%]"
        style={flip ? { scale: '-1 1' } : undefined}
      >
        <defs>
          {colors.map((c, i) => (
            <linearGradient key={c} id={`lw-${id}-${i}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={c} stopOpacity="0" />
              <stop offset={0.25 + i * 0.15} stopColor={c} stopOpacity="1" />
              <stop offset="1" stopColor={c} stopOpacity="0" />
            </linearGradient>
          ))}
          <filter id={`lb-${id}`} x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        {PATHS.map((d, i) => (
          <g key={d}>
            {/* glow */}
            <path d={d} fill="none" stroke={`url(#lw-${id}-${i})`} strokeWidth={i === 0 ? 10 : 6} filter={`url(#lb-${id})`} opacity="0.8" />
            {/* core line */}
            <path d={d} fill="none" stroke={`url(#lw-${id}-${i})`} strokeWidth={i === 0 ? 2 : 1.2} />
          </g>
        ))}
      </svg>
    </div>
  )
}

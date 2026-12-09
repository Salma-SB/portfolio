import { motion } from 'framer-motion'
import { useId } from 'react'

/** Stroke path of the "S" monogram — also used by the loader and favicon. */
export const LOGO_PATH =
  'M17.25 6.1C15.9 4.6 14.1 3.75 12 3.75c-3 0-5.25 1.75-5.25 4.1 0 2.55 2.35 3.35 5.25 4.05 2.9.7 5.25 1.55 5.25 4.2 0 2.4-2.25 4.15-5.25 4.15-2.2 0-4.1-.85-5.45-2.35'

interface Props {
  size?: number
  /** Animate the stroke drawing (loader) */
  draw?: boolean
  className?: string
}

export function Logo({ size = 32, draw = false, className = '' }: Props) {
  const gid = `logo-grad-${useId().replace(/:/g, '')}`
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2DE2FF" />
          <stop offset="0.5" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#FF2D55" />
        </linearGradient>
      </defs>
      <motion.path
        d={LOGO_PATH}
        stroke={`url(#${gid})`}
        strokeWidth={3.2}
        strokeLinecap="round"
        initial={draw ? { pathLength: 0 } : false}
        animate={draw ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  )
}

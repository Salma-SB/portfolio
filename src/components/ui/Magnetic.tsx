import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useRichMotion } from '../../lib/hooks'

interface Props {
  children: ReactNode
  strength?: number
  className?: string
}

/** Wrapper that makes its child follow the pointer slightly (magnetic effect). */
export function Magnetic({ children, strength = 0.3, className = '' }: Props) {
  const rich = useRichMotion()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })

  const onMove = (e: React.PointerEvent) => {
    if (!rich || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={rich ? { x: sx, y: sy } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

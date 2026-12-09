import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useRichMotion } from '../../lib/hooks'

interface Props {
  children: ReactNode
  className?: string
  /** max tilt in degrees */
  max?: number
  spotlight?: boolean
  as?: 'div' | 'article' | 'li'
}

/**
 * Card with a 3D tilt that follows the mouse + a radial "spotlight" border/glow.
 * Effects are disabled on touch devices and when reduced motion is requested.
 */
export function TiltCard({ children, className = '', max = 8, spotlight = true, as = 'div' }: Props) {
  const rich = useRichMotion()
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 200, damping: 20 })
  const sy = useSpring(py, { stiffness: 200, damping: 20 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const mx = useTransform(px, (v) => `${v * 100}%`)
  const my = useTransform(py, (v) => `${v * 100}%`)
  const glow = useMotionTemplate`radial-gradient(320px circle at ${mx} ${my}, rgba(45,226,255,0.18), transparent 60%)`
  const border = useMotionTemplate`radial-gradient(220px circle at ${mx} ${my}, rgba(103,232,249,0.9), transparent 60%)`
  const opacity = useMotionValue(0)

  const MotionTag = motion[as] as typeof motion.div

  const onMove = (e: React.PointerEvent) => {
    if (!rich || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onEnter = () => rich && opacity.set(1)
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
    opacity.set(0)
  }

  return (
    <MotionTag
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      style={rich ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      whileHover={rich ? { y: -6 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`group relative ${className}`}
    >
      {spotlight && rich && (
        <>
          {/* inner glow */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{ background: glow, opacity }}
          />
          {/* border glow (masked to the 1px border) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[inherit] p-px transition-opacity duration-300"
            style={{
              background: border,
              opacity,
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </>
      )}
      {children}
    </MotionTag>
  )
}

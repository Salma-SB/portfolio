import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useRichMotion } from '../lib/hooks'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary, [data-cursor="hover"]'

/** Custom cursor (dot + lagging ring). Desktop with fine pointer only. */
export function Cursor() {
  const enabled = useRichMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null
      setHovering(!!target?.closest?.(INTERACTIVE))
    }
    const leave = () => setVisible(false)

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 -ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-accent-300/70"
        style={{ x: rx, y: ry }}
        animate={{
          scale: hovering ? 1.7 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering ? 'rgba(0,200,240,0.12)' : 'rgba(0,200,240,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
      <motion.div
        className="absolute left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent-400 shadow-[0_0_12px_rgba(45,226,255,0.9)]"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.5 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  )
}

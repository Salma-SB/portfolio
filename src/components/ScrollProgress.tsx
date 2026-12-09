import { motion, useScroll, useSpring } from 'framer-motion'

/** Reading progress bar at the very top (scaleX bound to scroll). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent-600 via-accent-400 to-ember-400"
      style={{ scaleX }}
    />
  )
}

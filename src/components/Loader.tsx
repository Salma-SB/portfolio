import { motion } from 'framer-motion'
import { Logo } from './ui/Logo'

/** Very short intro screen: the "S" draws itself, then fades out (< 1s). */
export function Loader() {
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[90] grid place-items-center bg-night"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="drop-shadow-[0_0_30px_rgba(0,200,240,0.6)]"
      >
        <Logo size={72} draw />
      </motion.div>
    </motion.div>
  )
}

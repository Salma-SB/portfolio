import { motion } from 'framer-motion'
import { barGrow, ease, viewportOnce } from '../../lib/animations'

interface Props {
  title: string
  subtitle?: string
  id?: string
  /** "— ABOUT ME —" style with bars on both sides */
  centered?: boolean
  className?: string
  /** color of the small neon bar */
  color?: keyof typeof barColors
}

const barColors = {
  cyan: 'from-accent-500 to-accent-300 shadow-[0_0_10px_rgba(0,200,240,0.9)]',
  red: 'from-ember-600 to-ember-400 shadow-[0_0_10px_rgba(255,45,85,0.9)]',
  green: 'from-green-500 to-lime-300 shadow-[0_0_10px_rgba(132,255,80,0.9)]',
  orange: 'from-orange-600 to-orange-400 shadow-[0_0_10px_rgba(255,120,40,0.9)]',
  purple: 'from-fuchsia-600 to-purple-400 shadow-[0_0_10px_rgba(200,60,255,0.9)]',
}

/** Section heading: the neon bar grows from 0, then the uppercase title fades in. */
export function SectionTitle({ title, subtitle, id, centered, className = '', color = 'cyan' }: Props) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} className={className}>
      <div className="flex items-center gap-3">
        <motion.span
          variants={barGrow}
          className={`h-[3px] w-7 shrink-0 origin-left rounded-full bg-gradient-to-r ${barColors[color]}`}
          aria-hidden="true"
        />
        <motion.h2
          id={id}
          variants={{
            hidden: { opacity: 0, x: -8 },
            show: { opacity: 1, x: 0, transition: { duration: 0.5, ease, delay: 0.35 } },
          }}
          className="text-base font-bold uppercase tracking-[0.14em] text-white sm:text-lg"
        >
          {title}
        </motion.h2>
        {centered && (
          <motion.span
            variants={barGrow}
            className={`h-[3px] w-7 shrink-0 origin-left rounded-full bg-gradient-to-r ${barColors[color]}`}
            aria-hidden="true"
          />
        )}
      </div>
      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
          }}
          className="mt-1.5 pl-10 text-sm text-zinc-400"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}

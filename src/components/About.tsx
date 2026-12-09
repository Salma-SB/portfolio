import { motion } from 'framer-motion'
import { about } from '../data/portfolio'
import { fadeUp, stagger, viewportOnce } from '../lib/animations'
import { useRichMotion } from '../lib/hooks'
import { Icon } from './ui/Icon'
import { SectionTitle } from './ui/SectionTitle'
import { TiltCard } from './ui/TiltCard'

/** Each card icon gets a different hover micro-animation. */
const cardEdges = ['edge-cyan', 'edge-red', 'edge-blue']
const iconHover = [{ rotate: [0, -12, 12, 0] }, { scale: [1, 1.18, 1, 1.12, 1] }, { y: [0, -6, 0, -3, 0] }]

export function About() {
  const rich = useRichMotion()
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1.9fr] lg:items-center">
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <SectionTitle id="about-title" title={about.eyebrow} centered color="cyan" className="mb-4" />
          <motion.h3 variants={fadeUp} className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            {about.title}
          </motion.h3>
          <motion.p variants={fadeUp} className="mt-4 leading-relaxed text-zinc-300">
            {about.text}
          </motion.p>
        </motion.div>

        <div aria-hidden="true" className="hidden h-40 w-px bg-gradient-to-b from-transparent via-accent-500/40 to-transparent lg:block" />

        <motion.ul
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-5 sm:grid-cols-3"
        >
          {about.cards.map((card, i) => (
            <motion.li key={card.title} variants={fadeUp} className="h-full">
              <TiltCard className={`glass glass-hover neon-edge ${cardEdges[i % cardEdges.length]} h-full p-6`}>
                <motion.div
                  className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-500/30 to-ember-500/10 text-accent-300 ring-1 ring-accent-400/30"
                  whileHover={rich ? iconHover[i % iconHover.length] : undefined}
                  transition={{ duration: 0.6 }}
                >
                  <Icon name={card.icon} size={26} />
                </motion.div>
                <h4 className="text-lg font-bold leading-snug text-white">{card.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{card.text}</p>
              </TiltCard>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

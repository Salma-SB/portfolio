import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education, educationSection } from '../data/portfolio'
import { fadeUp, stagger, viewportOnce } from '../lib/animations'
import { SectionTitle } from './ui/SectionTitle'

export function Education() {
  return (
    <div>
      <SectionTitle id="education-title" title={educationSection.title} subtitle={educationSection.subtitle} color="orange" className="mb-8" />
      <motion.ul variants={stagger(0.15)} initial="hidden" whileInView="show" viewport={viewportOnce} className="space-y-4">
        {education.map((ed) => (
          <motion.li key={ed.degree + ed.school} variants={fadeUp} className="glass glass-hover neon-edge edge-blue flex items-center gap-5 p-5">
            {/* graduation cap "lands" with a small bounce */}
            <motion.span
              variants={{
                hidden: { opacity: 0, y: -40, rotate: -20 },
                show: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 380, damping: 11, delay: 0.25 } },
              }}
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent-500/40 to-ember-600/20 text-accent-200 ring-1 ring-accent-400/30"
            >
              <GraduationCap size={34} aria-hidden="true" />
            </motion.span>
            <div>
              <h3 className="text-base font-bold text-white sm:text-lg">{ed.degree}</h3>
              <p className="font-bold text-accent-200">{ed.school}</p>
              <p className="mt-1 text-sm text-zinc-400">{ed.detail}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

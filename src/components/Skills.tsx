import { motion } from 'framer-motion'
import { skillCategories, skillsSection } from '../data/portfolio'
import { bounceIn, fadeUp, stagger, viewportOnce } from '../lib/animations'
import { Icon } from './ui/Icon'
import { SectionTitle } from './ui/SectionTitle'

export function Skills() {
  return (
    <div>
      <SectionTitle id="skills-title" title={skillsSection.title} subtitle={skillsSection.subtitle} color="green" className="mb-8" />
      <motion.ul
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0"
      >
        {skillCategories.map((cat) => (
          <motion.li
            key={cat.title}
            variants={fadeUp}
            className="glass glass-hover flex flex-col items-center px-4 py-6 text-center xl:rounded-none xl:border-y-0 xl:border-r-0 xl:border-l xl:bg-transparent xl:shadow-none xl:backdrop-blur-none xl:first:border-l-0 xl:hover:shadow-none"
          >
            <motion.span
              variants={bounceIn}
              className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-accent-500/15 text-accent-300 ring-1 ring-accent-400/30"
            >
              <Icon name={cat.icon} size={26} />
            </motion.span>
            <h3 className="text-sm font-bold text-white">{cat.title}</h3>
            <ul className="mt-2 flex flex-wrap justify-center gap-x-1 text-sm leading-relaxed text-zinc-400" aria-label={`${cat.title} skills`}>
              {cat.items.map((item, i) => (
                <li key={item.name}>
                  {item.name}
                  {i < cat.items.length - 1 && <span aria-hidden="true">,</span>}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

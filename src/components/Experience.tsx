import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { experiences, experienceSection, type Experience as ExperienceItem } from '../data/portfolio'
import { drawPath, ease, fadeIn, slideInRight, stagger, viewportOnce } from '../lib/animations'
import { SectionTitle } from './ui/SectionTitle'
import { SmartImage } from './ui/SmartImage'

/** Placeholder "wordmark" (first word of the company name) shown until a logo file exists. */
function Wordmark({ name }: { name: string }) {
  const word = name.split(/[\s·]+/)[0]
  return <span className="text-gradient px-2 text-center text-xl font-extrabold tracking-wide">{word}</span>
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="rgba(57,255,136,0.15)" stroke="rgba(57,255,136,0.7)" />
      <motion.path d="M6 10.5l2.6 2.6L14 7.6" fill="none" stroke="#39FF88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" variants={drawPath} />
    </svg>
  )
}

function TimelineItem({ item, label, index }: { item: ExperienceItem; label: string; index: number }) {
  const red = index % 2 === 1
  return (
    <motion.li initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="relative pl-10 sm:pl-14">
      {/* dot that "lights up" with a pulse when the card enters */}
      <span aria-hidden="true" className="absolute left-0 top-7 grid h-[22px] w-[22px] -translate-x-1/2 place-items-center sm:left-0">
        <motion.span
          className="absolute inset-0 rounded-full bg-accent-500/50"
          variants={{ hidden: { scale: 1, opacity: 0 }, show: { scale: [1, 2.4], opacity: [0.7, 0], transition: { duration: 1.2, delay: 0.3, repeat: 2 } } }}
        />
        <motion.span
          className="relative h-[18px] w-[18px] rounded-full border-2 border-accent-400 bg-night shadow-[0_0_16px_2px_rgba(0,200,240,0.8)]"
          variants={{
            hidden: { scale: 0.6, opacity: 0.4 },
            show: { scale: 1, opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
          }}
        />
      </span>

      <motion.article variants={slideInRight} className={`glass glass-hover neon-edge ${red ? 'edge-red' : 'edge-cyan'} grid gap-5 p-5 sm:p-6 md:grid-cols-[110px_1fr] xl:grid-cols-[110px_1fr_220px]`}>
        <div className="grid h-20 w-full place-items-center overflow-hidden rounded-xl bg-white/[0.03] ring-1 ring-accent-400/15 md:h-full md:min-h-[90px]">
          <SmartImage src={item.logo} alt={item.logoAlt} className="max-h-16 w-auto max-w-[80%] object-contain" fallback={<Wordmark name={item.company} />} />
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="text-lg font-bold text-white">
              {item.role} <span className="font-medium text-zinc-300">— {item.company}</span>
            </h3>
            <span
              className={`tag whitespace-nowrap ${
                red
                  ? '!border-ember-400/60 !bg-ember-500/20 !text-ember-200 shadow-[0_0_12px_-2px_rgba(255,45,85,0.7)]'
                  : '!border-accent-400/60 !bg-accent-500/20 !text-accent-100 shadow-[0_0_12px_-2px_rgba(0,200,240,0.7)]'
              }`}
            >
              {item.badge}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.description}</p>
        </div>

        <div className="md:col-span-2 xl:col-span-1 xl:border-l xl:border-accent-500/15 xl:pl-5">
          <p className="mb-2 text-sm font-semibold text-white">{label}</p>
          <motion.ul variants={stagger(0.15, 0.4)} className="space-y-2">
            {item.highlights.map((h) => (
              <motion.li key={h} variants={fadeIn} className="flex items-center gap-2 text-sm text-zinc-300">
                <Check />
                {h}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.article>
    </motion.li>
  )
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-center md:gap-16">
          <SectionTitle id="experience-title" title={experienceSection.title} color="red" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportOnce}
            transition={{ delay: 0.5, duration: 0.6, ease }}
            className="text-sm text-zinc-400"
          >
            {experienceSection.subtitle}
          </motion.p>
        </div>

        <div className="relative md:ml-24 lg:ml-36">
          {/* timeline track + progress line drawn with scroll */}
          <div aria-hidden="true" className="absolute bottom-6 left-0 top-6 w-px bg-accent-500/15" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-6 left-0 top-6 w-px origin-top bg-gradient-to-b from-accent-400 via-accent-500 to-ember-500 shadow-[0_0_8px_rgba(0,200,240,0.8)]"
            style={{ scaleY }}
          />
          <ol ref={listRef} className="space-y-6">
            {experiences.map((exp, i) => (
              <TimelineItem key={exp.role + exp.company} item={exp} index={i} label={experienceSection.highlightsLabel} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

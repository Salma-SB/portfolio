import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { certifications, certificationsSection } from '../data/portfolio'
import { asset } from '../lib/asset'
import { fadeUp, stagger, viewportOnce } from '../lib/animations'
import { Icon } from './ui/Icon'
import { SectionTitle } from './ui/SectionTitle'

export function Certifications() {
  return (
    <section aria-labelledby="certifications-title" className="relative py-10 sm:py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:items-center">
        <SectionTitle id="certifications-title" title={certificationsSection.title} subtitle={certificationsSection.subtitle} color="purple" />
        <motion.ul variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewportOnce} className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c) => {
            const content = (
              <>
                {/* light sweep on hover */}
                <span className="shine" aria-hidden="true" />
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-accent-300 transition-transform duration-500 group-hover:[transform:rotateY(180deg)]">
                  <Icon name={c.icon} size={30} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-snug text-zinc-200">{c.title}</span>
                  {(c.issuer || c.date) && (
                    <span className="mt-1 block text-xs text-zinc-400">{[c.issuer, c.date].filter(Boolean).join(' · ')}</span>
                  )}
                </span>
                {c.url && (
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="ml-auto shrink-0 self-start text-accent-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                )}
              </>
            )
            const cls = 'group glass glass-hover neon-edge edge-blue relative flex h-full items-center gap-4 overflow-hidden p-5'
            return (
              <motion.li key={c.title} variants={fadeUp}>
                {c.url ? (
                  <a href={asset(c.url)} target="_blank" rel="noreferrer" className={cls}>
                    {content}
                    <span className="sr-only"> — view certificate (PDF, opens in a new tab)</span>
                  </a>
                ) : (
                  <div className={cls}>{content}</div>
                )}
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

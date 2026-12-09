import { motion } from 'framer-motion'
import { ArrowRight, Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { contact, profile } from '../data/portfolio'
import { fadeUp, stagger, viewportOnce } from '../lib/animations'
import { Magnetic } from './ui/Magnetic'

export function Contact() {
  const links = [
    { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail size={18} aria-hidden="true" />, external: false },
    { label: 'LinkedIn', href: profile.linkedin, icon: <FaLinkedinIn size={17} aria-hidden="true" />, external: true },
    { label: 'GitHub', href: profile.github, icon: <FaGithub size={18} aria-hidden="true" />, external: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="glass neon-edge relative flex flex-col gap-8 overflow-hidden !border-transparent !bg-gradient-to-r from-accent-900/30 via-[#070b14]/60 to-ember-900/25 p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />

          <motion.div variants={fadeUp} className="relative flex items-center gap-5 lg:flex-1">
            <span className="animate-plane hidden shrink-0 text-accent-200 sm:block" aria-hidden="true">
              <Send size={52} strokeWidth={1.4} className="drop-shadow-[0_0_14px_rgba(45,226,255,0.7)]" />
            </span>
            <div>
              <h2 id="contact-title" className="text-2xl font-bold text-white sm:text-3xl">
                {contact.title}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-300">{contact.text}</p>
            </div>
          </motion.div>

          <motion.ul variants={fadeUp} className="relative flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-white">
            {links.map((l, i) => (
              <li key={l.label} className="flex items-center gap-5">
                <a
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="link-underline inline-flex items-center gap-2"
                >
                  {l.icon}
                  {l.label}
                  {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
                {i < links.length - 1 && <span className="hidden h-5 w-px bg-accent-300/30 sm:block" aria-hidden="true" />}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="relative">
            <Magnetic strength={0.4}>
              <span className="relative inline-block">
                {/* pulsing halo */}
                <span aria-hidden="true" className="animate-halo-pulse absolute inset-0 rounded-full bg-accent-500/50" />
                <a href={`mailto:${profile.email}`} className="group btn-primary relative">
                  <span className="shine" aria-hidden="true" />
                  {contact.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </a>
              </span>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

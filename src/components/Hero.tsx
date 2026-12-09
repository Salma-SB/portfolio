import { motion } from 'framer-motion'
import { ArrowRight, CodeXml, Download, Rocket } from 'lucide-react'
import { useState } from 'react'
import { heroTechs, profile } from '../data/portfolio'
import { ease, fadeUp, letter, scaleIn, stagger } from '../lib/animations'
import { asset } from '../lib/asset'
import { brandColors } from '../lib/icons'
import { scrollToId } from '../lib/scroll'
import { HeroIllustration } from './HeroIllustration'
import { Icon } from './ui/Icon'
import { LightWaves } from './ui/LightWaves'
import { Magnetic } from './ui/Magnetic'
import { SmartImage } from './ui/SmartImage'
import { Typewriter } from './ui/Typewriter'

/** Delay so the intro starts right as the loader fades out. */
const INTRO = 0.8

function Letters({
  text,
  gradient,
  delay = 0,
  onDone,
}: {
  text: string
  /** gradient class: 'text-gradient' (cyan) or 'text-gradient-red' */
  gradient?: string
  delay?: number
  onDone?: () => void
}) {
  const chars = Array.from(text)
  const n = chars.length
  return (
    <motion.span
      aria-hidden="true"
      className="inline-block"
      variants={stagger(0.045, delay)}
      initial="hidden"
      animate="show"
      onAnimationComplete={onDone}
    >
      {chars.map((c, i) => (
        <motion.span
          key={i}
          variants={letter}
          className={`inline-block whitespace-pre ${gradient ?? ''}`}
          // Each letter shows its own slice of one shared gradient (same as the final 250% gradient),
          // so swapping to the single animated element after the intro is seamless.
          style={
            gradient
              ? { backgroundSize: `${n * 250}% 100%`, backgroundPosition: `${(i / (n * 2.5 - 1)) * 100}% 50%` }
              : undefined
          }
        >
          {c}
        </motion.span>
      ))}
    </motion.span>
  )
}

export function Hero() {
  const [nameDone, setNameDone] = useState(false)
  const nameText = `${profile.name}.`
  // First name in cyan, the rest ("Sebbar.") in red
  const firstName = profile.firstName
  const rest = nameText.slice(firstName.length)

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center pb-20 pt-28 lg:pt-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 id="hero-title" aria-label={`${profile.greeting} ${nameText}`} className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl">
            <Letters text={profile.greeting} delay={INTRO} />
            <br />
            {nameDone ? (
              // After the intro, one element per word with the slowly moving gradient
              <span aria-hidden="true" className="inline-block">
                <span className="text-gradient animate-gradient-x">{firstName}</span>
                <span className="text-gradient-red animate-gradient-x">{rest}</span>
              </span>
            ) : (
              <>
                <Letters text={firstName} gradient="text-gradient" delay={INTRO + 0.35} />
                <Letters
                  text={rest}
                  gradient="text-gradient-red"
                  delay={INTRO + 0.35 + firstName.length * 0.045}
                  onDone={() => setNameDone(true)}
                />
              </>
            )}
          </h1>

          <motion.div variants={stagger(0.1, INTRO + 0.9)} initial="hidden" animate="show">
            <motion.p
              variants={scaleIn}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-500/10 px-4 py-1.5 text-base font-semibold text-accent-200 shadow-[0_0_24px_-6px_rgba(0,200,240,0.6)] sm:text-lg"
            >
              <CodeXml size={18} aria-hidden="true" className="text-accent-300" />
              <Typewriter words={profile.roles} startDelay={(INTRO + 1.6) * 1000} />
            </motion.p>

            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {profile.tagline}
            </motion.p>

            <motion.p variants={fadeUp} className="mt-4 flex items-center gap-2 text-sm text-zinc-200 sm:text-base">
              <Rocket size={18} className="shrink-0 text-accent-300" aria-hidden="true" />
              {profile.availability}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('projects')
                  }}
                  className="group btn-primary"
                >
                  <span className="shine" aria-hidden="true" />
                  <Rocket size={16} aria-hidden="true" />
                  Explore projects
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <a href={asset(profile.cv)} download={profile.cvFileName} className="btn-outline">
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </motion.div>

            <motion.ul variants={stagger(0.06)} className="mt-8 flex flex-wrap gap-2.5" aria-label="Main technologies">
              {heroTechs.map((t, i) => (
                <motion.li key={t.name} variants={fadeUp}>
                  {/* inner element levitates (CSS), outer handles the reveal */}
                  <span
                    className="animate-float inline-flex items-center gap-1.5 rounded-full border border-accent-400/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-sm"
                    style={{ animationDuration: `${4 + (i % 3) * 0.9}s`, animationDelay: `${i * 0.35}s` }}
                  >
                    <Icon name={t.icon} size={14} style={{ color: brandColors[t.icon] }} />
                    {t.name}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: INTRO + 0.3 }}
          className="relative"
        >
          <SmartImage
            src={profile.heroImage}
            alt={profile.heroImageAlt}
            loading="eager"
            fetchPriority="high"
            width={560}
            height={448}
            className="animate-float mx-auto h-auto w-full max-w-[560px]"
            style={{ animationDuration: '7s' }}
            fallback={<HeroIllustration />}
          />
        </motion.div>
      </div>

      <LightWaves variant="hero" className="inset-x-0 bottom-0 -z-10 h-48 opacity-70 sm:h-64" />

      {/* scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('about')
        }}
        aria-label="Scroll to the About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: INTRO + 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-zinc-400 md:flex"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-accent-300/50 pt-1.5">
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-accent-300" />
        </span>
        Scroll
      </motion.a>
    </section>
  )
}

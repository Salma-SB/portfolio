import { AnimatePresence, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect, useState } from 'react'
import { About } from './components/About'
import { BackToTop } from './components/BackToTop'
import { Background } from './components/Background'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { Marquee } from './components/ui/Marquee'
import { skillCategories } from './data/portfolio'
import { usePrefersReducedMotion } from './lib/hooks'
import { scrollToId, setLenis } from './lib/scroll'

const allTechs = skillCategories.flatMap((c) => c.items)

export default function App() {
  const reduced = usePrefersReducedMotion()
  const [loading, setLoading] = useState(true)

  // Short intro screen (< 1s)
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 750)
    return () => window.clearTimeout(t)
  }, [])

  // Smooth scrolling (disabled with prefers-reduced-motion)
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, wheelMultiplier: 1 })
    setLenis(lenis)
    return () => {
      setLenis(null)
      lenis.destroy()
    }
  }, [reduced])

  // Honor a #hash in the URL on first load
  useEffect(() => {
    if (loading) return
    const id = window.location.hash.slice(1)
    if (id) window.setTimeout(() => scrollToId(id), 100)
  }, [loading])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Background />
      <ScrollProgress />
      <Cursor />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />

        {/* Skills + Education side by side on desktop */}
        <section id="skills" aria-labelledby="skills-title" className="relative py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.7fr_auto_1fr]">
            <Skills />
            <div aria-hidden="true" className="hidden w-px bg-gradient-to-b from-transparent via-accent-500/40 to-transparent lg:block" />
            <div id="education">
              <Education />
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-7xl px-5 sm:px-8">
            <Marquee items={allTechs} />
          </div>
        </section>

        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}

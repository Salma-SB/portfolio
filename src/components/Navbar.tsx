import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { navLinks, profile } from '../data/portfolio'
import { ease, menuItem, stagger } from '../lib/animations'
import { asset } from '../lib/asset'
import { useActiveSection } from '../lib/hooks'
import { getLenis, scrollToId } from '../lib/scroll'
import { Logo } from './ui/Logo'

export function Navbar() {
  const detected = useActiveSection(navLinks.map((l) => l.id))
  // The clicked link stays active until the user scrolls manually
  const [pinned, setPinned] = useState<string | null>(null)
  const active = pinned ?? detected
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  // Lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    if (!pinned) return
    const unpin = () => setPinned(null)
    const opts = { passive: true, once: true } as const
    window.addEventListener('wheel', unpin, opts)
    window.addEventListener('touchmove', unpin, opts)
    window.addEventListener('keydown', unpin, { once: true })
    return () => {
      window.removeEventListener('wheel', unpin)
      window.removeEventListener('touchmove', unpin)
      window.removeEventListener('keydown', unpin)
    }
  }, [pinned])

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setPinned(id)
    if (open) {
      setOpen(false)
      // wait for the menu to unlock scrolling
      window.setTimeout(() => scrollToId(id), 250)
    } else scrollToId(id)
  }

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease, delay: 0.75 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Background layer: fades in and shrinks (scaleY) on scroll — transform/opacity only */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 origin-top border-b border-accent-500/15 bg-night/75 backdrop-blur-xl"
        initial={false}
        animate={{ opacity: scrolled ? 1 : 0, scaleY: scrolled ? 0.86 : 1 }}
        transition={{ duration: 0.35, ease }}
      />
      <motion.nav
        aria-label="Main"
        initial={false}
        animate={{ y: scrolled ? -5 : 0 }}
        transition={{ duration: 0.35, ease }}
        className="relative z-[60] mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          onClick={(e) => go(e, 'home')}
          className="flex items-center gap-2.5 rounded-lg"
          aria-label={`${profile.name} — back to top`}
        >
          <Logo size={30} />
          <span className="text-[1.05rem] font-bold tracking-tight text-white">{profile.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => go(e, link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block rounded-md px-3.5 py-2 text-sm transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent-500 to-accent-300 shadow-[0_0_10px_rgba(45,226,255,0.8)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="hidden rounded-md p-1.5 text-zinc-200 transition-colors hover:text-accent-300 sm:block"
          >
            <FaGithub size={20} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="hidden rounded-md p-1.5 text-zinc-200 transition-colors hover:text-accent-300 sm:block"
          >
            <FaLinkedinIn size={19} aria-hidden="true" />
          </a>
          <a
            href={asset(profile.cv)}
            download={profile.cvFileName}
            className="group btn-primary hidden !px-4 !py-2 !text-xs sm:inline-flex"
          >
            <span className="shine" aria-hidden="true" />
            Download CV <Download size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative z-[60] grid h-10 w-10 place-items-center rounded-full border border-accent-400/30 bg-white/5 text-white lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
            className="fixed inset-0 z-50 flex flex-col bg-night/95 px-8 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
            data-lenis-prevent
          >
            <motion.ul variants={stagger(0.07, 0.1)} initial="hidden" animate="show" exit="exit" className="space-y-2">
              {navLinks.map((link) => (
                <motion.li key={link.id} variants={menuItem}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => go(e, link.id)}
                    className={`block py-2 text-3xl font-bold ${active === link.id ? 'text-gradient' : 'text-white'}`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
              className="mt-auto flex items-center gap-4"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-accent-400/30"
              >
                <FaGithub size={20} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-accent-400/30"
              >
                <FaLinkedinIn size={19} aria-hidden="true" />
              </a>
              <a href={asset(profile.cv)} download={profile.cvFileName} className="btn-primary ml-auto">
                Download CV <Download size={16} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

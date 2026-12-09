import type { Transition, Variants } from 'framer-motion'

/** Shared easing — a soft "ease-out-expo"-like curve used everywhere. */
export const ease = [0.22, 1, 0.36, 1] as const

export const viewportOnce = { once: true, amount: 0.2 } as const

export const spring: Transition = { type: 'spring', stiffness: 260, damping: 20 }

/** Fade + 30px rise. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease } },
}

/** Parent container: children animate one after another (0.1s). */
export const stagger = (staggerChildren = 0.1, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease } },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } },
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
}

/** Letter-by-letter reveal (used by the hero title). */
export const letter: Variants = {
  hidden: { opacity: 0, y: '0.5em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}

/** Section title bar grows from 0 to full width (scaleX — transform only). */
export const barGrow: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.5, ease } },
}

/** Icon "drops in" with a bounce. */
export const bounceIn: Variants = {
  hidden: { opacity: 0, y: -24, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 12 } },
}

/** Checkmark path drawing. */
export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.5, ease } },
}

/** Modal enter / exit. */
export const modal: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease } },
  exit: { opacity: 0, scale: 0.95, y: 8, transition: { duration: 0.2 } },
}

/** Mobile menu links cascade. */
export const menuItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.15 } },
}

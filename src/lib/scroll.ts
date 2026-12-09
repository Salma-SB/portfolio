import type Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance
}

export function getLenis() {
  return lenisInstance
}

/** Smooth-scroll to a section id (uses Lenis when active, native otherwise). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  // The 72px navbar offset comes from `scroll-padding-top` in index.css
  // (respected by both Lenis and native scrollIntoView).
  if (lenisInstance) {
    lenisInstance.scrollTo(id === 'home' ? 0 : el, { duration: 1.2 })
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (id === 'home') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }
  // Keep the URL hash in sync and move focus for keyboard / screen reader users
  history.replaceState(null, '', `#${id}`)
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.2 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
  history.replaceState(null, '', window.location.pathname + window.location.search)
}

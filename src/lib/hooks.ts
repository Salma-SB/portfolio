import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'

/** Reactive `matchMedia`. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', cb)
      return () => mql.removeEventListener('change', cb)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/** True on devices with a precise pointer that can hover (mouse/trackpad) and a desktop-ish width. */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 768px)')

/** Rich effects (tilt, parallax, magnetic, cursor) only on fine pointer + motion allowed. */
export function useRichMotion() {
  const reduced = usePrefersReducedMotion()
  const fine = useFinePointer()
  return fine && !reduced
}

/** Returns the id of the section currently in view (for the navbar). */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join(',')

  useEffect(() => {
    const sectionIds = key.split(',')
    const onScroll = () => {
      // The active section is the last one whose top passed 40% of the viewport.
      const line = window.innerHeight * 0.4
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        // A block nested in another section (e.g. Education next to Skills on desktop)
        // only counts when it sits clearly below its parent's top (stacked layout).
        const parent = el.parentElement?.closest('section[id]')
        if (parent && sectionIds.includes(parent.id) && top - parent.getBoundingClientRect().top < 150) continue
        if (top <= line) current = id
      }
      // At the very bottom, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sectionIds[sectionIds.length - 1]
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [key])

  return active
}

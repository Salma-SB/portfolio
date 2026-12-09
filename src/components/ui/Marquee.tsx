import { motion, useAnimationFrame, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { Tech } from '../../data/portfolio'
import { brandColors } from '../../lib/icons'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { Icon } from './Icon'

function Item({ tech }: { tech: Tech }) {
  return (
    <li className="flex shrink-0 items-center gap-2 rounded-full border border-accent-400/15 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300">
      <Icon name={tech.icon} size={18} style={{ color: brandColors[tech.icon] ?? '#67E8F9' }} />
      {tech.name}
    </li>
  )
}

/** Infinite logo strip that smoothly slows down on hover. Static list with reduced motion. */
export function Marquee({ items, speed = 40 }: { items: Tech[]; speed?: number }) {
  const reduced = usePrefersReducedMotion()
  const trackRef = useRef<HTMLUListElement>(null)
  const x = useMotionValue(0)
  const [hovered, setHovered] = useState(false)
  const factor = useSpring(1, { stiffness: 60, damping: 20 })
  const halfWidth = useRef(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const measure = () => (halfWidth.current = el.scrollWidth / 2)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [reduced])

  useEffect(() => {
    factor.set(hovered ? 0.2 : 1)
  }, [hovered, factor])

  useAnimationFrame((_, delta) => {
    const half = halfWidth.current
    if (reduced || !half) return
    let next = x.get() - (speed * factor.get() * delta) / 1000
    if (next <= -half) next += half
    x.set(next)
  })

  if (reduced) {
    return (
      <ul className="flex flex-wrap justify-center gap-3" aria-label="All technologies">
        {items.map((t) => (
          <Item key={t.name} tech={t} />
        ))}
      </ul>
    )
  }

  return (
    <div
      className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <span className="sr-only">Technologies: {items.map((t) => t.name).join(', ')}</span>
      <motion.ul ref={trackRef} style={{ x }} className="flex w-max gap-3 py-1" aria-hidden="true">
        {[...items, ...items].map((t, i) => (
          <Item key={`${t.name}-${i}`} tech={t} />
        ))}
      </motion.ul>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'

interface Props {
  words: string[]
  typeSpeed?: number
  deleteSpeed?: number
  hold?: number
  startDelay?: number
}

/**
 * Typewriter that cycles through `words`.
 * Screen readers get the first word only (the animated text is aria-hidden).
 * With reduced motion, the first word is shown statically.
 */
export function Typewriter({ words, typeSpeed = 70, deleteSpeed = 35, hold = 1800, startDelay = 1200 }: Props) {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (reduced) return
    const t = window.setTimeout(() => setStarted(true), startDelay)
    return () => window.clearTimeout(t)
  }, [reduced, startDelay])

  useEffect(() => {
    if (reduced || !started) return
    const word = words[index % words.length]
    let delay = deleting ? deleteSpeed : typeSpeed
    if (!deleting && text === word) delay = hold
    if (deleting && text === '') delay = 300

    const t = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)
    return () => window.clearTimeout(t)
  }, [text, deleting, index, words, started, reduced, typeSpeed, deleteSpeed, hold])

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '')
  const shown = reduced ? words[0] : text

  return (
    <span className="relative inline-grid">
      <span className="sr-only">{words[0]}</span>
      {/* invisible ghost keeps the width stable */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {longest}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1 whitespace-nowrap">
        {shown}
        {!reduced && <span className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-accent-300" />}
      </span>
    </span>
  )
}

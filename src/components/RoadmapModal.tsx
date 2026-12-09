import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, Circle, Lock, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { inProgressProject } from '../data/portfolio'
import { modal } from '../lib/animations'
import { getLenis } from '../lib/scroll'

interface Props {
  open: boolean
  onClose: () => void
}

/** "Learn more" modal with the Job Application Agent roadmap. */
export function RoadmapModal({ open, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const p = inProgressProject

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // Simple focus trap
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  const done = p.roadmap.filter((s) => s.done).length

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-night/70 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="roadmap-title"
            variants={modal}
            initial="hidden"
            animate="show"
            exit="exit"
            data-lenis-prevent
            className="glass relative max-h-[85vh] w-full max-w-lg overflow-y-auto !bg-[#0A0E16]/95 p-6 shadow-[0_30px_80px_-20px_rgba(0,200,240,0.6)] sm:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <span className="tag gap-1.5 uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
              </span>
              {p.badge}
            </span>
            <h3 id="roadmap-title" className="mt-3 text-2xl font-bold text-white">
              {p.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{p.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
              <span className="font-semibold uppercase tracking-wider text-accent-200">Roadmap</span>
              <span>
                Step {Math.max(done, 1)}/{p.roadmap.length}
              </span>
            </div>
            <ol className="mt-3 space-y-2.5">
              {p.roadmap.map((step, i) => (
                <motion.li
                  key={step.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className={`flex items-start gap-3 text-sm ${step.done ? 'text-white' : 'text-zinc-400'}`}
                >
                  {step.done ? (
                    <CircleCheck size={18} className="mt-px shrink-0 text-accent-400" aria-hidden="true" />
                  ) : (
                    <Circle size={18} className="mt-px shrink-0 text-zinc-600" aria-hidden="true" />
                  )}
                  <span>
                    <span className="sr-only">{step.done ? 'Done: ' : 'Planned: '}</span>
                    {step.label}
                  </span>
                </motion.li>
              ))}
            </ol>

            <p className="mt-6 flex items-center gap-2 rounded-xl bg-white/5 p-3 text-xs text-zinc-400">
              <Lock size={14} className="shrink-0 text-accent-300" aria-hidden="true" />
              {p.privateNote}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, ExternalLink, FileText, Sparkles } from 'lucide-react'
import { useCallback, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { featuredProject, inProgressProject, projects, projectsSection, type Project } from '../data/portfolio'
import { ease, fadeUp, scaleIn, stagger, viewportOnce } from '../lib/animations'
import { useRichMotion } from '../lib/hooks'
import { RoadmapModal } from './RoadmapModal'
import { Icon } from './ui/Icon'
import { SectionTitle } from './ui/SectionTitle'
import { SmartImage } from './ui/SmartImage'
import { TiltCard } from './ui/TiltCard'

function Tags({ tags }: { tags: string[] }) {
  return (
    <motion.ul
      variants={stagger(0.07)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="flex flex-wrap gap-2"
      aria-label="Technologies"
    >
      {tags.map((t) => (
        <motion.li key={t} variants={scaleIn} className="tag">
          {t}
        </motion.li>
      ))}
    </motion.ul>
  )
}

/** Built-in mock screenshot used until public/projects/docmind.png exists. */
function DocMindMock() {
  return (
    <div className="flex aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F3F6FA] text-[8px] text-zinc-500" aria-hidden="true">
      <div className="w-1/4 space-y-1.5 bg-[#0B1220] p-2.5">
        <div className="mb-3 flex items-center gap-1 font-bold text-white">
          <FileText size={10} /> DocMind
        </div>
        {['Documents', 'Chat', 'Pipeline', 'Settings'].map((l, i) => (
          <div key={l} className={`rounded px-1.5 py-1 ${i === 1 ? 'bg-accent-500 text-[#04121A]' : 'text-accent-200/70'}`}>
            {l}
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="h-2 w-1/3 rounded bg-zinc-300" />
        <div className="ml-auto mt-7 max-w-[70%] rounded-lg bg-accent-500 px-2 py-1.5 text-[#04121A]">Ask about your documents…</div>
        <div className="max-w-[85%] space-y-1 rounded-lg bg-white p-2 shadow-sm">
          <div className="h-1.5 w-full rounded bg-zinc-200" />
          <div className="h-1.5 w-11/12 rounded bg-zinc-200" />
          <div className="h-1.5 w-2/3 rounded bg-zinc-200" />
          <div className="mt-1 flex gap-1">
            <span className="rounded bg-accent-100 px-1 text-accent-600">[1] report.pdf p.4</span>
            <span className="rounded bg-accent-100 px-1 text-accent-600">[2] scan.png</span>
          </div>
        </div>
        <div className="mt-auto flex items-center gap-1 rounded-lg bg-white p-1.5 shadow-sm">
          <div className="h-1.5 flex-1 rounded bg-zinc-200" />
          <div className="rounded bg-accent-500 px-1.5 py-0.5 text-[#04121A]">Send</div>
        </div>
      </div>
    </div>
  )
}

function FeaturedCard({ project }: { project: Project }) {
  const rich = useRichMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 150, damping: 20 })
  const y = useSpring(my, { stiffness: 150, damping: 20 })
  const [hover, setHover] = useState(false)

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!rich) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -14)
    my.set(((e.clientY - r.top) / r.height - 0.5) * -10)
  }

  return (
    <motion.article variants={fadeUp} className="relative overflow-hidden rounded-2xl p-px">
      {/* animated gradient border: a rotating conic gradient behind a 1px inset (transform only) */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-2xl">
        <div className="animate-spin-border absolute left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#00C8F0_50deg,#3B82F6_90deg,transparent_150deg,transparent_190deg,#FF2D55_240deg,#39FF88_290deg,transparent_330deg)] opacity-80" />
      </div>
      <div className="relative grid gap-6 rounded-[15px] bg-[#080B12]/95 p-4 backdrop-blur-md sm:p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-center md:gap-8">
        <div
          className="relative overflow-hidden rounded-xl ring-1 ring-accent-400/30"
          onPointerMove={onMove}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => {
            setHover(false)
            mx.set(0)
            my.set(0)
          }}
        >
          <motion.div style={rich ? { x, y } : undefined} animate={{ scale: hover && rich ? 1.06 : 1 }} transition={{ duration: 0.5, ease }}>
            <SmartImage
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={800}
              height={500}
              className="aspect-[16/10] w-full object-cover"
              fallback={<DocMindMock />}
            />
          </motion.div>
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 overflow-hidden rounded-full bg-gradient-to-r from-green-300 to-green-500 px-2.5 py-1 text-[11px] font-bold text-[#04121A] shadow-[0_0_16px_rgba(57,255,136,0.7)]">
            <span className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent" aria-hidden="true" />
            Featured <Sparkles size={12} aria-hidden="true" />
          </span>
        </div>

        <div className="pb-2 md:pb-0">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
          <p className="mt-2 max-w-xl leading-relaxed text-zinc-300">{project.description}</p>
          <div className="mt-4">
            <Tags tags={project.tags} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a href={project.github} target="_blank" rel="noreferrer" className="group link-underline inline-flex items-center gap-2 text-white">
              <FaGithub size={16} aria-hidden="true" /> View on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {project.demo && (
              <>
                <span className="h-4 w-px bg-accent-400/40" aria-hidden="true" />
                <a href={project.demo} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 text-accent-200">
                  Live Demo <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

const projectEdges = ['edge-green', 'edge-blue', 'edge-red']

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li variants={fadeUp} className="h-full">
      <TiltCard as="article" max={6} className={`glass glass-hover neon-edge ${projectEdges[index % projectEdges.length]} flex h-full gap-4 p-5`}>
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-500/40 to-ember-600/20 text-accent-200 ring-1 ring-accent-400/30 transition-transform duration-300 group-hover:scale-110">
          <Icon name={project.icon} size={28} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="break-words text-base font-bold text-white">{project.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{project.description}</p>
          <div className="mt-3">
            <Tags tags={project.tags} />
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-accent-200 transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:text-white"
          >
            View on GitHub
            <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
            <span className="sr-only"> — {project.title} (opens in a new tab)</span>
          </a>
        </div>
      </TiltCard>
    </motion.li>
  )
}

function InProgressBanner({ onOpen }: { onOpen: () => void }) {
  const p = inProgressProject
  const done = Math.max(p.roadmap.filter((s) => s.done).length, 1)
  const total = p.roadmap.length

  return (
    <motion.div
      variants={fadeUp}
      className="glass neon-edge edge-purple relative flex flex-col gap-5 overflow-hidden !bg-gradient-to-r from-fuchsia-800/35 via-purple-900/20 to-ember-800/25 p-5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500/60 to-purple-700/40 text-white ring-1 ring-fuchsia-300/40 shadow-[0_0_24px_-4px_rgba(200,60,255,0.7)]">
        <BriefcaseBusiness size={30} aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="tag gap-1.5 !py-0.5 text-[10px] uppercase tracking-wider">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-300" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-300" />
          </span>
          {p.badge}
        </span>
        <h3 className="mt-2 text-lg font-bold text-white">{p.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-zinc-300">{p.description}</p>
        <div className="mt-3 flex items-center gap-3">
          <div
            className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-label={`${p.title} progress`}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-valuetext={`Step ${done} of ${total}`}
          >
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-accent-500 to-ember-400"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: done / total }}
              viewport={viewportOnce}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
            />
          </div>
          <span className="whitespace-nowrap text-xs text-zinc-400">
            Step {done}/{total}
          </span>
        </div>
      </div>
      <button type="button" onClick={onOpen} className="btn-outline shrink-0 self-start sm:self-center" aria-haspopup="dialog">
        {p.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
      </button>
    </motion.div>
  )
}

export function Projects() {
  const [modalOpen, setModalOpen] = useState(false)
  const close = useCallback(() => setModalOpen(false), [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="projects-title" title={projectsSection.title} subtitle={projectsSection.subtitle} color="green" />
          <motion.a
            href={projectsSection.viewAllUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, ease, delay: 0.3 }}
            className="group btn-outline !px-5 !py-2 !text-xs"
          >
            {projectsSection.viewAllLabel}
            <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            <span className="sr-only"> on GitHub (opens in a new tab)</span>
          </motion.a>
        </div>

        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="space-y-6">
          <FeaturedCard project={featuredProject} />

          <motion.ul variants={stagger(0.1)} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </motion.ul>

          <InProgressBanner onOpen={() => setModalOpen(true)} />
        </motion.div>
      </div>
      <RoadmapModal open={modalOpen} onClose={close} />
    </section>
  )
}

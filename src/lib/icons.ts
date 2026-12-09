import type { ComponentType, SVGProps } from 'react'
import {
  SiCelery,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiNvidia,
  SiGit,
  SiHuggingface,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiStripe,
  SiSymfony,
  SiTailwindcss,
  SiTypescript,
  SiWebauthn,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import {
  Award,
  Bot,
  BrainCircuit,
  CalendarDays,
  ChartColumn,
  CodeXml,
  Database,
  FileSearch,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react'

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>

/**
 * Icon registry used by `src/data/portfolio.ts`.
 * Add an entry here to make a new key available in the data file.
 */
export const icons = {
  // Tech logos (simple-icons via react-icons)
  python: SiPython,
  java: FaJava,
  django: SiDjango,
  fastapi: SiFastapi,
  springboot: SiSpringboot,
  react: SiReact,
  postgresql: SiPostgresql,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  redis: SiRedis,
  rabbitmq: SiRabbitmq,
  docker: SiDocker,
  git: SiGit,
  celery: SiCelery,
  stripe: SiStripe,
  symfony: SiSymfony,
  webauthn: SiWebauthn,
  huggingface: SiHuggingface,
  nvidia: SiNvidia,
  // Generic icons (lucide)
  server: Server,
  brain: BrainCircuit,
  shield: ShieldCheck,
  bot: Bot,
  network: Network,
  calendar: CalendarDays,
  code: CodeXml,
  star: Star,
  chart: ChartColumn,
  award: Award,
  database: Database,
  rag: FileSearch,
  sparkles: Sparkles,
} satisfies Record<string, IconComponent>

export type IconKey = keyof typeof icons

/** Brand colors used for the small tech pills / marquee (kept soft on dark bg). */
export const brandColors: Partial<Record<IconKey, string>> = {
  python: '#FFD43B',
  java: '#F89820',
  django: '#44B78B',
  fastapi: '#05C3A7',
  springboot: '#6DB33F',
  react: '#61DAFB',
  postgresql: '#7FA7D6',
  typescript: '#5A9BE6',
  tailwind: '#38BDF8',
  redis: '#FF4438',
  rabbitmq: '#FF6600',
  docker: '#2496ED',
  git: '#F05032',
  celery: '#B6DE64',
  stripe: '#8F87FF',
  symfony: '#E5E7EB',
  huggingface: '#FFD21E',
}

/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit this file to update the whole site.
 * ─────────────────────────────────────────────────────────────
 *
 * • Image paths are relative to the `public/` folder (e.g. "/hero.webp"
 *   → public/hero.webp). Leave an image field empty ("") to show the
 *   built-in placeholder instead.
 * • `icon` fields take a key from `src/lib/icons.tsx` (e.g. "python",
 *   "server", "brain"). Unknown keys fall back to a generic code icon.
 * • Optional links (like `demo`) are hidden when empty.
 */

import type { IconKey } from '../lib/icons'

/* ---------- Types ---------- */

export interface NavLink {
  id: string // must match a section id
  label: string
}

export interface Tech {
  name: string
  icon: IconKey
}

export interface Experience {
  role: string
  company: string
  badge: string
  description: string
  highlights: string[]
  logo: string // path in /public, "" = initials placeholder
  logoAlt: string
}

export interface Project {
  title: string
  description: string
  tags: string[]
  github: string
  demo?: string // shown only if non-empty
  image?: string
  icon?: IconKey
}

export interface RoadmapStep {
  label: string
  done: boolean
}

/* ---------- Content ---------- */

export const profile = {
  name: 'Salma Sebbar',
  firstName: 'Salma',
  greeting: "Hi, I'm",
  // Alternating texts for the typewriter badge (first one is shown when motion is reduced)
  roles: ['Backend & AI Engineer', 'RAG Systems Builder', 'Secure API Designer'],
  tagline:
    'I build secure backend systems and AI-powered applications, with a focus on RAG, LLM integration and multi-tenant data isolation.',
  availability: 'Open to Final-Year Project (PFE) internship opportunities.',
  cv: '/cv-salma-sebbar.pdf',
  cvFileName: 'CV-Salma-Sebbar.pdf',
  email: 'salmasebbar48@gmail.com',
  github: 'https://github.com/Salma-SB',
  linkedin: 'https://www.linkedin.com/in/sebbar-salma-546923240/',
  // Hero illustration: put your image in public/ (WebP recommended) and set the path,
  // e.g. '/hero.webp'. Empty string = animated SVG laptop placeholder.
  heroImage: '',
  heroImageAlt: 'Illustration of a laptop surrounded by floating code cards',
}

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const heroTechs: Tech[] = [
  { name: 'Python', icon: 'python' },
  { name: 'Java', icon: 'java' },
  { name: 'Django', icon: 'django' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'Spring Boot', icon: 'springboot' },
  { name: 'React', icon: 'react' },
  { name: 'PostgreSQL', icon: 'postgresql' },
]

export const about = {
  eyebrow: 'About me',
  title: 'A Passionate Developer',
  text: "I'm Salma Sebbar, a Software Engineering student with a strong interest in backend development, artificial intelligence and building secure, scalable solutions that make an impact.",
  cards: [
    { title: 'Backend Engineering', text: 'Designing robust and scalable systems', icon: 'server' as IconKey },
    { title: 'Applied AI & RAG', text: 'Building intelligent solutions with LLMs', icon: 'brain' as IconKey },
    { title: 'Secure System Design', text: 'Prioritizing security & data isolation', icon: 'shield' as IconKey },
  ],
}

export const experienceSection = {
  title: 'Experience',
  subtitle: 'Real-world projects and internships that shaped my skills.',
  highlightsLabel: 'What I worked on:',
}

export const experiences: Experience[] = [
  {
    role: 'Backend Developer Intern',
    company: 'AriMayi',
    badge: 'Internship',
    description:
      'Backend development of an educational chatbot platform with Django REST Framework, PostgreSQL, Redis, Celery and a secure multi-tenant architecture.',
    highlights: ['Django backend & APIs', 'Fail-closed role-based access control', 'LLM token quotas'],
    logo: '/logos/arimayi.png',
    logoAlt: 'AriMayi logo',
  },
  {
    role: 'AI / Computer Vision Project',
    company: 'OCP S.A. · JFC1',
    badge: 'Project Experience',
    description: 'PPE detection with YOLO and a React dashboard using FastAPI.',
    highlights: ['Computer vision & YOLO', 'Real-time alerts'],
    logo: '/logos/ocp.png',
    logoAlt: 'OCP logo',
  },
]

export const projectsSection = {
  title: 'Featured Projects',
  subtitle: 'A selection of my best work.',
  viewAllLabel: 'View all projects',
  viewAllUrl: 'https://github.com/Salma-SB?tab=repositories',
}

export const featuredProject: Project = {
  title: 'DocMind',
  description: 'A multimodal RAG document assistant with OCR, ChromaDB, citations and pipeline traceability.',
  tags: ['Python', 'FastAPI', 'React', 'ChromaDB', 'OCR'],
  github: 'https://github.com/Salma-SB/DocMind',
  demo: '', // ← add your live demo URL here to show the "Live Demo" link
  image: '/projects/docmind.png', // "" = built-in mock screenshot
}

export const projects: Project[] = [
  {
    title: 'edu-chatbot-backend',
    description: 'Multi-tenant Django backend with fail-closed access control, Celery and LLM token quotas.',
    tags: ['Django', 'Celery', 'Stripe'],
    github: 'https://github.com/Salma-SB/edu-chatbot-backend',
    icon: 'bot',
  },
  {
    title: 'backend-social-media-app',
    description: 'Spring Boot microservices with API Gateway, Eureka & RabbitMQ.',
    tags: ['Spring Boot', 'RabbitMQ'],
    github: 'https://github.com/Salma-SB/backend-social-media-app',
    icon: 'network',
  },
  {
    title: 'EventReservation',
    description: 'Symfony event booking platform with JWT auth and WebAuthn passkeys.',
    tags: ['Symfony', 'WebAuthn'],
    github: 'https://github.com/Salma-SB/MiniProjet2A-EventReservation-SalmaSebbar',
    icon: 'calendar',
  },
]

export const inProgressProject = {
  badge: 'In progress',
  title: 'JobMate',
  description:
    'An AI agent that matches job offers to my CV, builds a match report backed by real CV quotes and drafts a tailored cover letter, with human approval (LangGraph, FastAPI, pgvector).',
  ctaLabel: 'Learn more',
  stack: ['LangGraph', 'FastAPI', 'PostgreSQL + pgvector', 'Docker', 'GitHub Actions', 'MCP'],
  privateNote: 'The repository is private while the project is under active development.',
  // Progress bar = number of `done` steps / total steps
  roadmap: [
    { label: 'Conception: requirements, agent workflow, architecture, data model', done: true },
    { label: 'Setup: FastAPI, PostgreSQL + pgvector, JWT auth, Docker Compose, CI', done: true },
    { label: 'CV pipeline: PDF parsing, chunking, multilingual embeddings, semantic search', done: true },
    { label: 'Agent v1 (LangGraph): requirements, CV evidence, match report, cover letter', done: true },
    { label: 'Letter verification and human review loop', done: false },
    { label: 'Tools and security: offer fetching, company research, prompt-injection defenses', done: false },
    { label: 'Application tracker and live streaming', done: false },
    { label: 'Frontend (React, TypeScript, Tailwind)', done: false },
    { label: 'MCP server', done: false },
    { label: 'Evaluation report and live demo', done: false },
  ] satisfies RoadmapStep[],
}

export const skillsSection = {
  title: 'Skills',
  subtitle: 'Technologies I work with.',
}

export const skillCategories: { title: string; icon: IconKey; items: Tech[] }[] = [
  {
    title: 'Backend & APIs',
    icon: 'python',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'Django', icon: 'django' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Spring Boot', icon: 'springboot' },
    ],
  },
  {
    title: 'AI & Data',
    icon: 'brain',
    items: [
      { name: 'RAG', icon: 'rag' },
      { name: 'LLM APIs', icon: 'sparkles' },
      { name: 'ChromaDB', icon: 'database' },
      { name: 'sentence-transformers', icon: 'huggingface' },
      { name: 'LightGBM', icon: 'chart' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'react',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    title: 'Databases & Tools',
    icon: 'docker',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
    ],
  },
]

export const educationSection = {
  title: 'Education',
  subtitle: 'My academic background.',
}

export const education = [
  {
    degree: 'Software Engineering Program',
    school: 'ISSATSO',
    detail: 'Final-year engineering cycle',
  },
]

export const certificationsSection = {
  title: 'Certifications & Training',
  subtitle: 'Continuous learning for continuous growth.',
}

// `issuer` and `date` are optional; `url` turns the card into a link (e.g. to the certificate)
export const certifications: { title: string; icon: IconKey; issuer?: string; date?: string; url?: string }[] = [
  {
    title: 'Cisco Python Essentials 1',
    icon: 'code',
    issuer: 'Cisco Networking Academy',
    date: 'Feb 2025',
    url: '/certificates/cisco-python-essentials-1.pdf',
  },
  {
    title: 'Advanced Foundations of Python Programming',
    icon: 'python',
    issuer: 'Udemy',
    date: 'Nov 2024',
    url: '/certificates/udemy-advanced-python.pdf',
  },
  {
    title: 'Machine Learning Onramp',
    icon: 'brain',
    issuer: 'MathWorks',
    date: 'Oct 2025',
    url: '/certificates/mathworks-machine-learning-onramp.pdf',
  },
  {
    title: 'Getting Started with AI on Jetson Nano',
    icon: 'nvidia',
    issuer: 'NVIDIA',
    date: 'Apr 2025',
    url: '/certificates/nvidia-ai-jetson-nano.pdf',
  },
]

export const contact = {
  title: "Let's build something meaningful.",
  text: 'Feel free to reach out for collaboration, opportunities or any questions.',
  ctaLabel: 'Contact me',
}

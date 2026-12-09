import { profile } from '../data/portfolio'
import { LightWaves } from './ui/LightWaves'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-accent-500/10 pb-24">
      <LightWaves variant="footer" flip className="inset-x-0 bottom-0 -z-10 h-40 opacity-60" />
      <div className="mx-auto max-w-7xl px-5 py-6 text-sm text-zinc-400 sm:px-8">
        © {year} {profile.name}. All rights reserved.
      </div>
    </footer>
  )
}

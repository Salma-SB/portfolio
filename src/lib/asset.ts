/** Prefix a /public path with Vite's base URL (needed for GitHub Pages sub-paths). */
export function asset(path: string) {
  if (!path) return path
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
